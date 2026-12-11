package in.gov.mospi.skillintelligence.common;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuditService {

    private final AuditEventRepository repository;

    public AuditService(AuditEventRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public void record(Long actorUserId, String action, String resourceType, String resourceId, String summary) {
        AuditEventEntity event = new AuditEventEntity();
        event.setActorUserId(actorUserId);
        event.setAction(action);
        event.setResourceType(resourceType);
        event.setResourceId(resourceId);
        event.setSummary(summary);
        repository.save(event);
    }
}
