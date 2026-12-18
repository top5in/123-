import {
  dateKey,
  isPastDateTime,
  isTaskExpired,
  parseDateKey,
  removeTaskById,
} from "./planner";

/** Сохранённая задача ежедневника с датой, временем, статусом и настройкой напоминания. */
export type PlannerTask = {
  id: string;
  title: string;
  date: string;
  time: string;
  done: boolean;
  reminder: boolean;
  notificationId?: string;
};

/** Минимальный асинхронный интерфейс хранилища, совместимый с AsyncStorage. */
export type TaskStorage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

/** Черновые данные задачи до проверки и сохранения. */
export type TaskDraft = {
  title: string;
  date: string;
  time: string;
  reminder: boolean;
};

/** Возможные причины отклонения черновика задачи. */
export type TaskValidationError = "empty-title" | "invalid-time" | "past-time";

/** Проверяет черновик задачи; возвращает причину ошибки или `undefined`, если он допустим.
 * @param title Название задачи.
 * @param time Время в формате ЧЧ:ММ.
 * @param date Дата задачи.
 * @param now Текущий момент для проверки времени.
 */
export function validateTaskDraft(
  title: string,
  time: string,
  date: string,
  now = new Date(),
): TaskValidationError | undefined {
  if (!title.trim()) return "empty-title";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return "invalid-time";
  if (isPastDateTime(date, time, now)) return "past-time";
  return undefined;
}

/** Создаёт новую запись задачи из черновика и идентификатора.
 * @param draft Данные черновика.
 * @param id Идентификатор новой задачи.
 * @returns Новая задача с начальным статусом «не выполнена».
 */
export function createTaskRecord(draft: TaskDraft, id: string): PlannerTask {
  return {
    id,
    title: draft.title.trim(),
    date: draft.date,
    time: draft.time,
    done: false,
    reminder: draft.reminder,
  };
}

/** Добавляет задачу или заменяет редактируемую, сохраняя её статус выполнения.
 * @param tasks Текущий список задач.
 * @param task Данные задачи для добавления или обновления.
 * @param editingId Идентификатор обновляемой задачи; без него задача добавляется.
 * @returns Обновлённый список задач.
 */
export function upsertTask(
  tasks: PlannerTask[],
  task: PlannerTask,
  editingId?: string | null,
): PlannerTask[] {
  if (!editingId) return [...tasks, task];
  return tasks.map((current) =>
    current.id === editingId ? { ...task, id: editingId, done: current.done } : current,
  );
}

/** Переключает выполнение задачи и сообщает, нужно ли отменить её напоминание.
 * @param tasks Список задач.
 * @param id Идентификатор задачи.
 * @returns Новый список и идентификатор отменяемого напоминания, если задача отмечена выполненной.
 */
export function toggleTaskCompletion(tasks: PlannerTask[], id: string) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return { tasks: [...tasks], cancelledReminderId: undefined };
  const nextDone = !task.done;
  return {
    tasks: tasks.map((item) => item.id === id ? { ...item, done: nextDone } : item),
    cancelledReminderId: nextDone ? task.notificationId : undefined,
  };
}

/** Удаляет задачу по идентификатору.
 * @param tasks Список задач.
 * @param id Идентификатор удаляемой задачи.
 * @returns Список без указанной задачи.
 */
export function deleteTask(tasks: PlannerTask[], id: string): PlannerTask[] {
  return removeTaskById(tasks, id);
}

/** Переносит задачу на следующий день, сбрасывая статус и идентификатор напоминания.
 * @param task Переносимая задача.
 * @returns Копия задачи с новой датой.
 */
export function moveTaskOneDayForward(task: PlannerTask): PlannerTask {
  const tomorrow = parseDateKey(task.date);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return {
    ...task,
    date: dateKey(tomorrow),
    done: false,
    notificationId: undefined,
  };
}

/** Выбирает задачи на дату и сортирует их по времени.
 * @param tasks Полный список задач.
 * @param date Дата для отбора.
 * @returns Отсортированные по времени задачи.
 */
export function getTasksForDate(tasks: PlannerTask[], date: string): PlannerTask[] {
  return tasks
    .filter((task) => task.date === date)
    .sort((a, b) => a.time.localeCompare(b.time));
}

/** Проверяет, есть ли на указанную дату невыполненные задачи.
 * @param tasks Список задач.
 * @param date Проверяемая дата.
 * @returns `true`, если найдена хотя бы одна открытая задача.
 */
export function hasOpenTasksOnDate(tasks: PlannerTask[], date: string): boolean {
  return tasks.some((task) => task.date === date && !task.done);
}

/** Отмечает просроченные задачи выполненными.
 * @param tasks Список задач.
 * @param now Текущий момент, относительно которого определяется просрочка.
 * @returns Нормализованный список задач.
 */
export function normalizeExpiredTasks(tasks: PlannerTask[], now = new Date()): PlannerTask[] {
  return tasks.map((task) => ({
    ...task,
    done: task.done || isTaskExpired(task.date, task.time, now),
  }));
}

/** Вычисляет видимый месяц после смещения и выбирает его первый день.
 * @param currentMonth Текущий отображаемый месяц.
 * @param delta Смещение в месяцах (обычно −1 или 1).
 * @returns Новый видимый месяц и ключ выбранной даты.
 */
export function getMonthNavigation(currentMonth: Date, delta: number) {
  const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + delta, 1);
  return { visibleMonth: nextMonth, selectedDate: dateKey(nextMonth) };
}

/** Форматирует месяц и год по-русски с заглавной первой буквой.
 * @param date Дата внутри форматируемого месяца.
 * @returns Название месяца и год.
 */
export function formatMonth(date: Date): string {
  const label = date.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** Форматирует ключ даты как русское название дня недели и число.
 * @param key Ключ даты, разбираемый `parseDateKey`.
 * @returns Локализованное название выбранной даты.
 */
export function formatSelectedDate(key: string): string {
  const label = parseDateKey(key).toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** Подбирает русскую форму слова «дело» для количества.
 * @param count Количество задач.
 * @returns Количество с корректной формой существительного.
 */
export function formatTaskCount(count: number): string {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return `${count} дел`;
  if (last === 1) return `${count} дело`;
  if (last >= 2 && last <= 4) return `${count} дела`;
  return `${count} дел`;
}

/** Нормализует минуты и собирает время из значений колесного ввода.
 * @param hour Час от 0 до 23.
 * @param rawMinutes Введённые минуты; посторонние символы удаляются.
 * @returns Время ЧЧ:ММ либо `undefined`, если значения недопустимы.
 */
export function prepareWheelTime(hour: number, rawMinutes: string): string | undefined {
  const minutes = rawMinutes.replace(/\D/g, "").slice(0, 2).padStart(2, "0");
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) return undefined;
  if (!/^([0-5]\d)$/.test(minutes)) return undefined;
  return `${String(hour).padStart(2, "0")}:${minutes}`;
}

/** Сохраняет список задач в хранилище в формате JSON.
 * @param storage Совместимое асинхронное хранилище.
 * @param key Ключ записи.
 * @param tasks Список для сохранения.
 */
export async function saveTasks(storage: TaskStorage, key: string, tasks: PlannerTask[]): Promise<void> {
  await storage.setItem(key, JSON.stringify(tasks));
}

/** Загружает задачи, нормализует просроченные записи и сохраняет исправления.
 * @param storage Совместимое асинхронное хранилище.
 * @param key Ключ записи.
 * @param now Текущий момент для нормализации.
 * @returns Список задач или `undefined`, если запись отсутствует либо не читается.
 */
export async function restoreTasks(
  storage: TaskStorage,
  key: string,
  now = new Date(),
): Promise<PlannerTask[] | undefined> {
  const stored = await storage.getItem(key).catch(() => null);
  if (!stored) return undefined;
  try {
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return undefined;
    const tasks = normalizeExpiredTasks(parsed as PlannerTask[], now);
    if (JSON.stringify(tasks) !== JSON.stringify(parsed)) {
      await saveTasks(storage, key, tasks).catch(() => undefined);
    }
    return tasks;
  } catch {
    return undefined;
  }
}
