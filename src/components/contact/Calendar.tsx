import { useState } from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { es } from "date-fns/locale";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Calendario propio (ya no usa react-datepicker): semana empieza en lunes,
// los días pasados quedan bloqueados y al tocar un día queda seleccionado.

export interface CalendarProps {
  selectedDate: Date | null;
  onChange: (date: Date) => void;
  disabled?: boolean;
}

const WEEK_DAYS = ["L", "K", "M", "J", "V", "S", "D"];

export const Calendar = ({ selectedDate, onChange, disabled = false }: CalendarProps) => {
  const today = startOfDay(new Date());
  const [month, setMonth] = useState(() => startOfMonth(selectedDate ?? today));

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  });
  const canGoBack = isBefore(startOfMonth(today), month);
  const title = format(month, "MMMM yyyy", { locale: es });

  return (
    <div className={`select-none ${disabled ? "pointer-events-none opacity-35" : ""}`} aria-disabled={disabled}>
      {/* Mes y flechas */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-lg font-medium capitalize" aria-live="polite">
          {title}
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMonth((m) => addMonths(m, -1))}
            disabled={!canGoBack}
            aria-label="Mes anterior"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line"
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMonth((m) => addMonths(m, 1))}
            aria-label="Mes siguiente"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition hover:border-ink"
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 text-center text-[11px] tracking-[0.15em] text-muted uppercase">
        {WEEK_DAYS.map((d) => (
          <span key={d} className="pb-2">
            {d}
          </span>
        ))}
      </div>

      {/* Días */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const outside = !isSameMonth(day, month);
          const past = isBefore(day, today);
          const selected = selectedDate ? isSameDay(day, selectedDate) : false;
          if (outside) return <span key={day.toISOString()} aria-hidden="true" />;
          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={past}
              onClick={() => onChange(day)}
              aria-pressed={selected}
              aria-label={format(day, "EEEE d 'de' MMMM", { locale: es })}
              className={`relative flex h-10 items-center md:h-11 justify-center rounded-full text-sm transition ${
                selected
                  ? "bg-ink font-medium text-paper"
                  : past
                    ? "cursor-not-allowed text-ink/25"
                    : "hover:bg-line"
              }`}
            >
              {format(day, "d")}
              {isToday(day) && !selected && (
                <span aria-hidden="true" className="absolute bottom-1.5 h-1 w-1 rounded-full bg-ink" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};