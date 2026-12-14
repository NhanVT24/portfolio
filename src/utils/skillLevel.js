const LEVELS = [
  { min: 85, label: 'Thành thạo' },
  { min: 70, label: 'Khá' },
  { min: 50, label: 'Trung bình' },
  { min: 0, label: 'Cơ bản' },
];

export const getSkillLevelLabel = (level) => LEVELS.find((l) => level >= l.min).label;
