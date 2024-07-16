import { IconProps } from './icons';

export const Checkmark = ({ ariaHidden }: IconProps) => {
  return (
    <svg
      aria-hidden={ariaHidden}
      xmlns="http://www.w3.org/2000/svg"
      width="52"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="#767676"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 11.917 9.724 16.5 19 7.5"
      />
    </svg>
  );
};
