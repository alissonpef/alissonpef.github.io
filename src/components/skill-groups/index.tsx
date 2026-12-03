import { SanitizedSkillGroup } from '../../interfaces/sanitized-config';
import { getSkillBrand } from '../../constants/skill-brands';

const SkillBadge = ({ name }: { name: string }) => {
  const brand = getSkillBrand(name);
  const Icon = brand?.icon;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-base-content/10 bg-base-100/60 px-2 py-1 text-xs font-medium text-base-content">
      {Icon && (
        <Icon
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 ${brand?.color ? '' : 'text-primary'}`}
          style={brand?.color ? { color: brand.color } : undefined}
        />
      )}
      {name}
    </span>
  );
};

const SkillGroups = ({ skills }: { skills: SanitizedSkillGroup[] }) => (
  <div className="flex flex-col gap-4">
    {skills.map((group) => (
      <div
        key={group.category}
        className="grid grid-cols-1 gap-2 sm:grid-cols-[13.5rem_1fr] sm:items-start sm:gap-4"
      >
        <div className="pt-1 text-xs font-semibold uppercase tracking-wide text-base-content/50">
          {group.category}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {group.items.map((item) => (
            <SkillBadge key={item} name={item} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default SkillGroups;
