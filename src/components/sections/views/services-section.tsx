'use client';

import { QuoteForm } from '@/features/services/quote-form';
import { CONTACT_INFO, SERVICES } from '../content/portfolio-content';
import { MissionActions, MissionCard, MissionGrid, MissionLink, MissionTags } from '../ui/mission-card';

export function ServicesSection() {
  return (
    <div className="flex flex-col gap-4">
      <MissionGrid columns={1}>
        {SERVICES.map((service, index) => (
          <MissionCard
            key={service.title}
            id={`SRV-${String(index + 1).padStart(2, '0')}`}
            status="active"
            title={service.title}
            body={service.description}
          >
            <MissionTags items={service.deliverables} />
          </MissionCard>
        ))}
      </MissionGrid>
      <QuoteForm />
      {CONTACT_INFO.calUrl ? (
        <MissionActions>
          <MissionLink href={CONTACT_INFO.calUrl} external>
            Book discovery call
          </MissionLink>
        </MissionActions>
      ) : null}
    </div>
  );
}

