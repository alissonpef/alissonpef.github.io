import React, { Fragment } from 'react';
import { SanitizedExperience } from '../../interfaces/sanitized-config';
import { skeleton } from '../../utils';
import { t } from '../../utils/i18n';

const isCurrent = (to: string) =>
  ['present', 'presente'].includes(to.trim().toLowerCase());

const ListItem = ({
  time,
  position,
  company,
  companyLink,
  description,
  current = false,
}: {
  time: React.ReactNode;
  position?: React.ReactNode;
  company?: React.ReactNode;
  companyLink?: string;
  description?: string[];
  current?: boolean;
}) => (
  <li className="mb-6 ml-4">
    <div
      className={`absolute w-2.5 h-2.5 rounded-full border mt-1.5 ${
        current ? 'bg-primary border-primary' : 'bg-base-300 border-base-300'
      }`}
      style={{ left: '-5.5px' }}
    ></div>
    <div className="text-xs opacity-60">{time}</div>
    <h3 className="mt-0.5 text-base font-semibold leading-snug">{position}</h3>
    <div className="text-sm font-medium opacity-80">
      <a href={companyLink} target="_blank" rel="noreferrer">
        {company}
      </a>
    </div>
    {description && description.length > 0 && (
      <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] font-normal leading-relaxed opacity-80 marker:opacity-50">
        {description.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </li>
);

const ExperienceCard = ({
  experiences,
  loading,
}: {
  experiences: SanitizedExperience[];
  loading: boolean;
}) => {
  const renderSkeleton = () => {
    const array = [];
    for (let index = 0; index < 2; index++) {
      array.push(
        <ListItem
          key={index}
          time={skeleton({
            widthCls: 'w-5/12',
            heightCls: 'h-4',
          })}
          position={skeleton({
            widthCls: 'w-6/12',
            heightCls: 'h-4',
            className: 'my-1.5',
          })}
          company={skeleton({ widthCls: 'w-6/12', heightCls: 'h-3' })}
        />,
      );
    }
    return array;
  };

  return (
    <div className="card shadow-lg card-sm bg-base-100">
      <div className="card-body">
        <div className="mx-3">
          <h5 className="card-title">
            {loading ? (
              skeleton({ widthCls: 'w-32', heightCls: 'h-8' })
            ) : (
              <span className="text-base-content opacity-70">
                {t.experience}
              </span>
            )}
          </h5>
        </div>
        <div className="text-base-content">
          <ol className="relative border-l border-base-300 border-opacity-30 my-2 mx-4">
            {loading ? (
              renderSkeleton()
            ) : (
              <Fragment>
                {experiences.map((experience, index) => (
                  <ListItem
                    key={index}
                    time={`${experience.from} - ${experience.to}`}
                    position={experience.position}
                    company={experience.company}
                    companyLink={
                      experience.companyLink
                        ? experience.companyLink
                        : undefined
                    }
                    description={experience.description}
                    current={isCurrent(experience.to)}
                  />
                ))}
              </Fragment>
            )}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
