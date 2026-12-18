import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { Application, ReflectionKind } from "typedoc";

const projectRoot = process.cwd();
const outputDirectory = resolve(projectRoot, "docs/_generated_api");

function partsToText(parts = []) {
  return parts.map((part) => {
    if (part.kind === "code") return `\`\`${part.text ?? ""}\`\``;
    if (part.kind === "inline-tag") {
      const content = part.text ?? part.target ?? "";
      if (part.tag === "@code") return `\`\`${content}\`\``;
      if (part.tag === "@bold") return `**${content}**`;
      if (part.tag === "@italic") return `*${content}*`;
      return content;
    }
    return part.text ?? "";
  }).join("").trim();
}

function commentOf(node) {
  if (node.comment) return node.comment;
  return node.signatures?.find((signature) => signature.comment)?.comment;
}

function rstSafe(text) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/^\.\. (?=\S)/gm, "\\.. ")
    .trim();
}

function renderComment(comment) {
  if (!comment) return [];
  const lines = [];
  const summary = rstSafe(partsToText(comment.summary));
  if (summary) lines.push(summary);

  for (const tag of comment.blockTags ?? []) {
    const text = rstSafe(partsToText(tag.content));
    if (!text) continue;
    const labels = {
      "@param": "Параметр",
      "@returns": "Возвращает",
      "@return": "Возвращает",
      "@throws": "Исключение",
      "@example": "Пример",
      "@remarks": "Примечание",
      "@deprecated": "Устарело",
      "@defaultValue": "Значение по умолчанию",
    };
    const label = labels[tag.tag] ?? (tag.tag ?? "@tag").replace(/^@/, "");
    const parameter = tag.name ? ` \`\`${tag.name}\`\`` : "";
    lines.push(`**${label}${parameter}:** ${text}`);
  }
  return lines;
}

function formatType(type, depth = 0) {
  if (!type || depth > 4) return "не указан";
  switch (type.type) {
    case "intrinsic":
    case "reference":
      return `${type.name ?? "unknown"}${type.typeArguments?.length ? `<${type.typeArguments.map((item) => formatType(item, depth + 1)).join(", ")}>` : ""}`;
    case "literal":
      return JSON.stringify(type.value);
    case "array":
      return `${formatType(type.elementType, depth + 1)}[]`;
    case "tuple":
      return `[${(type.elements ?? []).map((item) => formatType(item, depth + 1)).join(", ")}]`;
    case "union":
      return (type.types ?? []).map((item) => formatType(item, depth + 1)).join(" | ");
    case "intersection":
      return (type.types ?? []).map((item) => formatType(item, depth + 1)).join(" & ");
    case "typeOperator":
      return `${type.operator} ${formatType(type.target, depth + 1)}`;
    case "reflection":
      return type.declaration?.name && type.declaration.name !== "__type"
        ? type.declaration.name
        : "объектный тип";
    case "conditional":
      return "условный тип";
    case "indexedAccess":
      return "тип по индексу";
    case "typeParameter":
      return type.name ?? "параметр типа";
    default:
      return type.name ?? "тип";
  }
}

function signatureOf(node) {
  const signatures = node.signatures?.length
    ? node.signatures
    : [node].filter((item) => item.parameters || ReflectionKind[item.kind] === "CallSignature");
  return signatures.map((signature) => {
    const parameters = (signature.parameters ?? []).map((parameter) => {
      const optional = parameter.flags?.isOptional ? "?" : "";
      const rest = parameter.flags?.isRest ? "..." : "";
      return `${rest}${parameter.name ?? "parameter"}${optional}: ${formatType(parameter.type)}`;
    });
    const result = signature.type ? ` → ${formatType(signature.type)}` : "";
    return `\`\`${node.name ?? signature.name ?? "call"}(${parameters.join(", ")})${result}\`\``;
  });
}

function childMembers(node) {
  const direct = node.children ?? [];
  const typeMembers = [];
  const collectTypeMembers = (type, depth = 0) => {
    if (!type || depth > 5) return;
    if (type.declaration?.children) typeMembers.push(...type.declaration.children);
    for (const argument of type.typeArguments ?? []) collectTypeMembers(argument, depth + 1);
    for (const nested of [...(type.types ?? []), ...(type.elements ?? [])]) {
      collectTypeMembers(nested, depth + 1);
    }
    if (type.elementType) collectTypeMembers(type.elementType, depth + 1);
    if (type.target) collectTypeMembers(type.target, depth + 1);
  };
  collectTypeMembers(node.type);
  const unique = new Map();
  for (const member of [...direct, ...typeMembers]) {
    const key = `${member.name ?? ""}:${member.kind ?? ""}`;
    if (!unique.has(key)) unique.set(key, member);
  }
  return [...unique.values()];
}

function renderDeclaration(node, depth = 2) {
  const kind = ReflectionKind[node.kind] ?? "Declaration";
  const heading = `${node.name ?? "Без имени"} — ${kind}`;
  const marker = depth === 2 ? "-" : "~";
  const description = renderComment(commentOf(node));
  const lines = ["", heading, marker.repeat(Math.max(heading.length, 3)), ""];
  if (description.length) lines.push(...description, "");

  const signatures = signatureOf(node);
  if (signatures.length) {
    lines.push("**Сигнатура:**", "", ...signatures.map((signature) => `* ${signature}`), "");
  } else if (node.type && kind !== "CallSignature") {
    lines.push(`**Тип:** \`${formatType(node.type)}\``, "");
  }

  const members = childMembers(node).filter((member) => {
    const kindName = ReflectionKind[member.kind] ?? "";
    return !["ConstructorSignature", "CallSignature", "Parameter"].includes(kindName);
  });
  for (const member of members) lines.push(...renderDeclaration(member, depth + 1));
  return lines;
}

function slugFor(moduleName) {
  return moduleName
    .replace(/\\/g, "/")
    .replace(/[^\p{L}\p{N}/_-]+/gu, "_")
    .replace(/\//g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

const application = await Application.bootstrapWithPlugins({ emit: "none" });
const project = await application.convert();
if (!project) throw new Error("TypeDoc could not parse the configured TypeScript entry points.");
const serialized = application.serializer.projectToObject(project, projectRoot);
const modules = [...(serialized.children ?? [])].sort((left, right) => left.name.localeCompare(right.name, "ru"));

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

const indexLines = [
  "Автоматическая документация исходного кода",
  "===========================================",
  "",
  "Эти страницы создаются при сборке Sphinx из TSDoc-комментариев TypeScript/TSX исходников.",
  "Каждый модуль ниже соответствует исходному файлу; описания, параметры, возвращаемые значения и свойства берутся из комментариев в коде.",
  "",
  "Модули",
  "------",
  "",
  ".. toctree::",
  "   :maxdepth: 1",
  "   :caption: Исходники TypeScript/TSX",
  "",
];

const usedSlugs = new Set();
for (const module of modules) {
  const sourcePath = module.sources?.[0]?.fileName ?? `${module.name}.ts`;
  let slug = slugFor(module.name || sourcePath);
  if (usedSlugs.has(slug)) slug = `${slug}_${usedSlugs.size + 1}`;
  usedSlugs.add(slug);

  const moduleTitle = sourcePath.replace(/\\/g, "/");
  const lines = [moduleTitle, "=".repeat(Math.max(moduleTitle.length, 3)), "", `Исходный файл: \`${moduleTitle}\`.`, ""];
  const declarations = module.children ?? [];
  if (!declarations.length) {
    lines.push("В этом модуле нет документированных экспортируемых элементов.", "");
  } else {
    for (const declaration of declarations) {
      if (commentOf(declaration)) lines.push(...renderDeclaration(declaration));
    }
    if (lines.length === 5) lines.push("Экспортируемые элементы этого файла не содержат собственных TSDoc-комментариев.", "");
  }
  await writeFile(resolve(outputDirectory, `${slug}.rst`), `${lines.join("\n").trim()}\n`, "utf8");
  indexLines.push(`   ${slug}`);
}

if (!modules.length) throw new Error("No TypeScript/TSX modules were found in TypeDoc entry points.");
await writeFile(resolve(outputDirectory, "index.rst"), `${indexLines.join("\n")}\n`, "utf8");
console.log(`Extracted TSDoc from ${modules.length} source modules into Sphinx reStructuredText; no TypeDoc HTML was generated.`);
