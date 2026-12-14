import { SORT_OPTIONS } from '../../utils/projects';
import Icon from '../common/Icon';
import Tag from '../common/Tag';

/**
 * Thanh công cụ: tìm kiếm theo tên/mô tả/công nghệ, lọc nhiều tag, sắp xếp.
 * Component "dumb": mọi state nằm ở trang Projects (đồng bộ URL).
 */
export default function ProjectFilters({ query, onQueryChange, tags, selectedTags, onToggleTag, onClearTags, sort, onSortChange }) {
  return (
    <div className="project-filters card" role="search">
      <div className="project-filters__row">
        <label htmlFor="project-search" className="visually-hidden">
          Tìm kiếm dự án
        </label>
        <div className="search-input">
          <Icon name="search" size={18} />
          <input
            id="project-search"
            type="search"
            placeholder="Tìm theo tên, mô tả, công nghệ… (gõ không dấu cũng được)"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            autoComplete="off"
          />
          {query && (
            <button type="button" className="search-input__clear" onClick={() => onQueryChange('')} aria-label="Xóa từ khóa">
              <Icon name="close" size={16} />
            </button>
          )}
        </div>

        <div className="select-field">
          <label htmlFor="project-sort">Sắp xếp</label>
          <select id="project-sort" value={sort} onChange={(e) => onSortChange(e.target.value)}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="project-filters__tags">
        <legend className="visually-hidden">Lọc theo công nghệ (chọn nhiều)</legend>
        <Tag active={selectedTags.length === 0} onClick={onClearTags}>
          Tất cả
        </Tag>
        {tags.map(({ tag, count }) => (
          <Tag key={tag} active={selectedTags.includes(tag)} onClick={() => onToggleTag(tag)} count={count}>
            {tag}
          </Tag>
        ))}
      </fieldset>
    </div>
  );
}
