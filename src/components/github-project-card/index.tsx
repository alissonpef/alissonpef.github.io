import { Fragment, useState } from 'react';
import { AiOutlineFork, AiOutlineStar, AiOutlineGithub } from 'react-icons/ai';
import { FiArrowUpRight } from 'react-icons/fi';
import { ga, getLanguageColor, skeleton } from '../../utils';
import { t } from '../../utils/i18n';
import { GithubProject } from '../../interfaces/github-project';
const GithubProjectCard = ({
  header,
  githubProjects,
  loading,
  limit,
  googleAnalyticsId,
}: {
  header: string;
  githubProjects: GithubProject[];
  loading: boolean;
  limit: number;
  googleAnalyticsId?: string;
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  if (!loading && githubProjects.length === 0) {
    return;
  }
  const languages = [
    ...new Set(
      githubProjects.map((project) => project.language).filter(Boolean),
    ),
  ];
  const getLanguageCount = (lang: string) =>
    githubProjects.filter((project) => project.language === lang).length;
  const filteredProjects = selectedLanguage
    ? githubProjects.filter((project) => project.language === selectedLanguage)
    : githubProjects;
  const renderSkeleton = () => {
    const array = [];
    for (let index = 0; index < limit; index++) {
      array.push(
        <div className="card shadow-md card-sm bg-base-100" key={index}>
          <div className="flex justify-between flex-col p-8 h-full w-full">
            <div>
              <div className="flex items-center">
                <span>
                  <h5 className="card-title text-lg">
                    {skeleton({
                      widthCls: 'w-32',
                      heightCls: 'h-8',
                      className: 'mb-1',
                    })}
                  </h5>
                </span>
              </div>
              <div className="mb-5 mt-1">
                {skeleton({
                  widthCls: 'w-full',
                  heightCls: 'h-4',
                  className: 'mb-2',
                })}
                {skeleton({ widthCls: 'w-full', heightCls: 'h-4' })}
              </div>
            </div>
            <div className="flex justify-between">
              <div className="flex grow">
                <span className="mr-3 flex items-center">
                  {skeleton({ widthCls: 'w-12', heightCls: 'h-4' })}
                </span>
                <span className="flex items-center">
                  {skeleton({ widthCls: 'w-12', heightCls: 'h-4' })}
                </span>
              </div>
              <div>
                <span className="flex items-center">
                  {skeleton({ widthCls: 'w-12', heightCls: 'h-4' })}
                </span>
              </div>
            </div>
          </div>
        </div>,
      );
    }
    return array;
  };
  const renderProjects = () => {
    return filteredProjects.map((item, index) => (
      <a
        className="group card shadow-md card-sm bg-base-100 cursor-pointer transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:ring-1 hover:ring-primary/40"
        href={item.html_url}
        key={index}
        onClick={(e) => {
          e.preventDefault();
          try {
            if (googleAnalyticsId) {
              ga.event('Click project', { project: item.name });
            }
          } catch (error) {
            console.error(error);
          }
          window?.open(item.html_url, '_blank');
        }}
      >
        <div className="flex justify-between flex-col p-6 h-full w-full">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h4 className="card-title text-lg tracking-wide text-base-content break-all">
                {item.name}
              </h4>
              <FiArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-base-content/40 transition-colors group-hover:text-primary" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-base-content/75">
              {item.description}
            </p>
            {item.topics && item.topics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.topics
                  .filter((topic) => topic !== item.language?.toLowerCase())
                  .slice(0, 4)
                  .map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary"
                    >
                      {topic}
                    </span>
                  ))}
              </div>
            )}
          </div>
          <div className="mt-5 flex items-center justify-between text-xs text-base-content/70">
            <span className="flex items-center">
              <span
                className="w-2.5 h-2.5 rounded-full mr-1.5"
                style={{ backgroundColor: getLanguageColor(item.language) }}
              />
              <span>{item.language}</span>
            </span>
            {(Number(item.stargazers_count) > 0 ||
              Number(item.forks_count) > 0) && (
              <span className="flex items-center gap-3">
                {Number(item.stargazers_count) > 0 && (
                  <span className="flex items-center">
                    <AiOutlineStar className="mr-0.5" />
                    {item.stargazers_count}
                  </span>
                )}
                {Number(item.forks_count) > 0 && (
                  <span className="flex items-center">
                    <AiOutlineFork className="mr-0.5" />
                    {item.forks_count}
                  </span>
                )}
              </span>
            )}
          </div>
        </div>
      </a>
    ));
  };
  return (
    <Fragment>
      <div className="col-span-1 lg:col-span-2">
        <div className="card bg-base-200 shadow-xl border border-base-300">
          <div className="card-body p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <div className="flex items-center space-x-3">
                {loading ? (
                  skeleton({
                    widthCls: 'w-12',
                    heightCls: 'h-12',
                    className: 'rounded-xl',
                  })
                ) : (
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl">
                    <AiOutlineGithub className="text-2xl" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-base-content truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-48', heightCls: 'h-8' })
                      : header}
                  </h3>
                  <div className="text-base-content/60 text-xs sm:text-sm mt-1 truncate">
                    {loading
                      ? skeleton({ widthCls: 'w-32', heightCls: 'h-4' })
                      : t.showcasingFeatured(githubProjects.length)}
                  </div>
                </div>
              </div>
            </div>

            {!loading && languages.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => setSelectedLanguage(null)}
                  className={`btn btn-xs sm:btn-sm rounded-full transition-all duration-300 ${
                    selectedLanguage === null
                      ? 'btn-primary shadow-lg scale-105'
                      : 'btn-ghost bg-base-100 hover:bg-base-300'
                  }`}
                >
                  {t.all}
                </button>
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`btn btn-xs sm:btn-sm rounded-full transition-all duration-300 ${
                      selectedLanguage === lang
                        ? 'btn-primary shadow-lg scale-105'
                        : 'btn-ghost bg-base-100 hover:bg-base-300'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full mr-2"
                      style={{ backgroundColor: getLanguageColor(lang) }}
                    />
                    {lang}
                    <span className="ml-1.5 opacity-60 text-xs">
                      ({getLanguageCount(lang)})
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading ? renderSkeleton() : renderProjects()}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
export default GithubProjectCard;
