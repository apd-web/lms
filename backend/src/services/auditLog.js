import { admin } from '../config/firebaseAdmin.js';

export function auditLog(logger, entry) {
  const auditRecord = {
    event: entry.event,
    actorUid: entry.actorUid,
    institutionId: entry.institutionId,
    branchId: entry.branchId,
    resource: entry.resource,
    action: entry.action,
    requestId: entry.requestId,
    metadata: entry.metadata ?? {},
    occurredAt: admin.firestore.FieldValue.serverTimestamp(),
  };

  logger.info(auditRecord, entry.message ?? 'audit event');

  return auditRecord;
}
