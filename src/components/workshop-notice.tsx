type WorkshopNoticeProps = {
  labelId?: string;
};

export function WorkshopNotice({ labelId }: WorkshopNoticeProps) {
  const labelled = Boolean(labelId);
  return (
    <svg
      className="notice"
      viewBox="0 0 280 360"
      role={labelled ? "img" : "presentation"}
      aria-labelledby={labelled ? labelId : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      {labelled ? (
        <title id={labelId}>Repair Workshop. Saturday, 10:30 AM. Studio 4.</title>
      ) : null}
      <rect x="12" y="18" width="256" height="328" rx="10" fill="#F7F1E4" />
      <rect x="12" y="18" width="256" height="328" rx="10" fill="none" stroke="#E3D7C4" />
      <rect x="108" y="6" width="68" height="20" rx="2" fill="#FADF5C" transform="rotate(-4 142 16)" />
      <text x="28" y="84" fill="#1C1915" fontSize="23" fontFamily="Georgia, serif">
        Repair Workshop
      </text>
      <text x="28" y="122" fill="#1C1915" fontSize="16" fontFamily="Georgia, serif">
        Saturday, 10:30 AM
      </text>
      <text x="28" y="150" fill="#1C1915" fontSize="16" fontFamily="Georgia, serif">
        Studio 4
      </text>
      <path d="M28 174 H132" stroke="#E3D7C4" strokeWidth="1.5" />
      <text x="28" y="210" fill="#3F3A33" fontSize="15" fontFamily="Georgia, serif">
        Bring the piece you
      </text>
      <text x="28" y="232" fill="#3F3A33" fontSize="15" fontFamily="Georgia, serif">
        want to fix.
      </text>
      <text x="28" y="264" fill="#3F3A33" fontSize="15" fontFamily="Georgia, serif">
        Tools are on the bench.
      </text>
    </svg>
  );
}
