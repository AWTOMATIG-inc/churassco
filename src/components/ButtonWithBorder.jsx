import Link from "next/link";

/**
 * Reusable Button Component with Gold Border styling.
 * Supports rendering either a Next.js routing Link or standard Button element.
 * 
 * @component
 * @param {Object} props - React props.
 * @param {string} props.name - Text label shown inside the button.
 * @param {boolean} [props.link=false] - Renders a Next.js Link if true.
 * @param {string} [props.href] - Link destination path (required if link=true).
 * @param {string} [props.className] - CSS style classes applied directly to the interactive element.
 * @param {string} [props.parentClass] - CSS style classes applied to the outer div wrapper.
 */
export default function ButtonWithBorder({
  name,
  className = "",
  link,
  parentClass = "",
  ...rest
}) {
  const btnClass = `inline-flex items-center justify-center border border-golden text-white font-semibold px-8 py-2.5 uppercase text-xs tracking-widest cursor-pointer rounded-md hover:bg-golden hover:text-brown hover:border-golden transition-all duration-300 text-nowrap font-helvetica ${className}`;

  if (link) {
    return (
      <div className={`inline-block ${parentClass}`}>
        <Link {...rest} className={btnClass}>
          {name}
        </Link>
      </div>
    );
  }
  return (
    <div className={`inline-block ${parentClass}`}>
      <button {...rest} className={btnClass}>
        {name}
      </button>
    </div>
  );
}

