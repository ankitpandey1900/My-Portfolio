'use client';

import { EXPERIENCE } from '../content/portfolio-content';
import { MissionCard, MissionGrid, MissionTags } from '../ui/mission-card';

export function FreelanceSection() {
  return (
    <MissionGrid columns={1}>
      {EXPERIENCE.map((entry) => (
        <MissionCard
          key={entry.company + entry.period}
          title={`${entry.role} · ${entry.company}`}
          tagline={entry.period}
          body={entry.description}
        >
          <MissionTags items={entry.highlights} />
        </MissionCard>
      ))}
    </MissionGrid>
  );
}
