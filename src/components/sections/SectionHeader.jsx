import Icon from '../ui/Icon';

export default function SectionHeader({ eyebrow, icon, title, text, center = false, action }) {
  return (
    <div
      className={`mb-10 flex flex-col gap-4 ${
        center ? 'mx-auto max-w-3xl items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div>
        {eyebrow && (
          <div className="eyebrow mb-2">
            {icon && <Icon name={icon} className="text-[18px]" />}
            {eyebrow}
          </div>
        )}
        <h2 className="section-title">{title}</h2>
        {text && <p className={`mt-2 text-sm text-muted ${center ? '' : 'max-w-xl'}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}
