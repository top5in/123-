/** День в сетке календаря с датой, номером и признаками текущего месяца и сегодняшнего дня! */
export type CalendarDay = {
  date: string;
  day: number;
  currentMonth: boolean;
  isToday: boolean;
};

/** Дополняет число слева нулём до двух знаков.
 * @param value Значение параметра `value`. */
export function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Формирует ключ даты в локальном часовом поясе в формате ГГГГ-ММ-ДД. */
export function dateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Преобразует ключ ГГГГ-ММ-ДД в объект даты локального времени.
 * @param key Значение параметра `key`. */
export function parseDateKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/** Проверяет, наступили ли указанная дата и время; `now` задаёт момент сравнения. */
export function isPastDateTime(date: string, time: string, now = new Date()) {
  const [hour, minute] = time.split(":").map(Number);
  const target = parseDateKey(date);
  target.setHours(hour, minute, 0, 0);
  return target.getTime() <= now.getTime();
}

/** Возвращает список задач без задачи с указанным идентификатором. */
export function removeTaskById<T extends { id: string }>(tasks: T[], id: string) {
  return tasks.filter((task) => task.id !== id);
}

/** Проверяет, истёк ли срок задачи: в полночь после указанной даты и времени.
 * @param date Значение параметра `date`.
 * @param time Значение параметра `time`. */
export function isTaskExpired(date: string, time: string, now = new Date()) {
  const [hour, minute] = time.split(":").map(Number);
  const expiry = parseDateKey(date);
  expiry.setHours(hour, minute, 0, 0);
  expiry.setDate(expiry.getDate() + 1);
  return expiry.getTime() <= now.getTime();
}

/** Строит сетку календарного месяца с понедельника, включая соседние дни; отмечает текущий месяц и сегодня.
 * @param month Значение параметра `month`.
 * @param todayKey Значение параметра `todayKey`.
 * @returns Результат выполнения функции. */
export function buildCalendarDays(month: Date, todayKey: string): CalendarDay[] {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const totalCells = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;

  return Array.from({ length: totalCells }, (_, index) => {
    const date = new Date(month.getFullYear(), month.getMonth(), index - mondayOffset + 1);
    return {
      date: dateKey(date),
      day: date.getDate(),
      currentMonth: date.getMonth() === month.getMonth(),
      isToday: dateKey(date) === todayKey,
    };
  });
}
