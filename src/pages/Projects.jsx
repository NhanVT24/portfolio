import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectFilters from '../components/projects/ProjectFilters';
import { SEARCH_DEBOUNCE_MS } from '../constants/config';
import { projects } from '../data/projects';
import { useDebounce } from '../hooks/useDebounce';
import { filterProjects, getAllTags, SORT_OPTIONS } from '../utils/projects';
import '../components/projects/Projects.css';

const ALL_TAGS = getAllTags(projects);
const SORT_VALUES = SORT_OPTIONS.map((o) => o.value);

/**
 * Trang dự án: dữ liệu từ src/data/projects.js, render bằng .map().
 * Filter/search/sort được đồng bộ lên URL (?q=&tags=&sort=) → có thể chia sẻ link kết quả lọc.
 */
export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS);

  const selectedTags = useMemo(() => searchParams.get('tags')?.split(',').filter((t) => ALL_TAGS.some((x) => x.tag === t)) ?? [], [searchParams]);
  const sortParam = searchParams.get('sort');
  const sort = SORT_VALUES.includes(sortParam) ? sortParam : SORT_VALUES[0];

  const updateParams = (changes) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => {
          if (!value || (Array.isArray(value) && value.length === 0)) next.delete(key);
          else next.set(key, Array.isArray(value) ? value.join(',') : value);
        });
        return next;
      },
      { replace: true },
    );

  const handleQueryChange = (value) => {
    setQuery(value);
    updateParams({ q: value.trim() });
  };

  const toggleTag = (tag) =>
    updateParams({ tags: selectedTags.includes(tag) ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag] });

  const clearAll = () => {
    setQuery('');
    updateParams({ q: '', tags: [], sort: '' });
  };

  const results = useMemo(
    () => filterProjects(projects, { query: debouncedQuery, tags: selectedTags, sort }),
    [debouncedQuery, selectedTags, sort],
  );

  const isFiltering = Boolean(debouncedQuery.trim() || selectedTags.length);

  return (
    <PageTransition variant="slide" title="Dự án">
      <div className="container">
        <SectionHeading
          as="h1"
          eyebrow="Projects"
          title="Dự án của mình"
          description="Lọc theo công nghệ (chọn nhiều), tìm kiếm theo tên/mô tả, hoặc sắp xếp theo thời gian."
        />

        <ProjectFilters
          query={query}
          onQueryChange={handleQueryChange}
          tags={ALL_TAGS}
          selectedTags={selectedTags}
          onToggleTag={toggleTag}
          onClearTags={() => updateParams({ tags: [] })}
          sort={sort}
          onSortChange={(value) => updateParams({ sort: value === SORT_VALUES[0] ? '' : value })}
        />

        <div className="project-results">
          <p aria-live="polite">
            Hiển thị <strong>{results.length}</strong> / {projects.length} dự án
            {selectedTags.length > 0 && <> · công nghệ: {selectedTags.join(' + ')}</>}
          </p>
          {isFiltering && (
            <Button variant="ghost" size="sm" icon="close" onClick={clearAll}>
              Xóa bộ lọc
            </Button>
          )}
        </div>

        {results.length === 0 ? (
          <EmptyState
            title="Không tìm thấy dự án phù hợp"
            description="Thử từ khóa khác hoặc bỏ bớt công nghệ đang chọn."
            action={
              <Button variant="outline" icon="refresh" onClick={clearAll}>
                Đặt lại bộ lọc
              </Button>
            }
          />
        ) : (
          <LayoutGroup>
            <div className="grid-auto">
              <AnimatePresence mode="popLayout">
                {results.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} highlight={debouncedQuery} />
                ))}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        )}
      </div>
    </PageTransition>
  );
}
