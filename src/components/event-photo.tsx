const rows = [
  { course: "Calculus", when: "Monday, 2 PM", room: "Room 110" },
  { course: "Statistics", when: "Tuesday, 9 AM", room: "Room 204", stats: true },
  { course: "History", when: "Thursday, 1 PM", room: "Room 18" },
];

export function EventPhoto({ highlight = false }: { highlight?: boolean }) {
  return (
    <svg className="event-photo" viewBox="0 0 360 240" aria-hidden="true">
      <rect width="360" height="240" fill="#F7F1E4" />
      <text x="20" y="36" fill="#1C1915" fontSize="18" fontFamily="Georgia, serif">
        Exam timetable
      </text>
      <text x="20" y="68" fill="#5E584E" fontSize="12" fontFamily="Georgia, serif">
        Course
      </text>
      <text x="150" y="68" fill="#5E584E" fontSize="12" fontFamily="Georgia, serif">
        When
      </text>
      <text x="270" y="68" fill="#5E584E" fontSize="12" fontFamily="Georgia, serif">
        Room
      </text>
      <path d="M20 78 H340" stroke="#E3D7C4" strokeWidth="1.5" />
      {rows.map((row, index) => {
        const y = 92 + index * 44;
        return (
          <g key={row.course}>
            {highlight && row.stats ? (
              <rect x="12" y={y - 4} width="336" height="36" rx="6" fill="#FADF5C" />
            ) : null}
            <text x="20" y={y + 20} fill="#1C1915" fontSize="15" fontFamily="Georgia, serif">
              {row.course}
            </text>
            <text x="150" y={y + 20} fill="#1C1915" fontSize="14" fontFamily="Georgia, serif">
              {row.when}
            </text>
            <text x="270" y={y + 20} fill="#1C1915" fontSize="14" fontFamily="Georgia, serif">
              {row.room}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
