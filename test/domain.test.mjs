import { describe, expect, it } from 'vitest';
import { ControlExceptionWaiverRegistry } from '../domain.mjs';
describe('ControlExceptionWaiverRegistry', () => {
  it('grants a waiver with documented justification and an authorized approver', () => {
    const registry = new ControlExceptionWaiverRegistry();
    const result = registry.waive({supplierId:'SUP-1',controlId:'CTRL-1',requestedBy:'manager',justificationDocumented:true,authorizedApprover:true});
    expect(result.status).toBe('waiver-granted');
  });
  it('keeps a waiver pending when authorization is missing', () => {
    const registry = new ControlExceptionWaiverRegistry();
    const result = registry.waive({supplierId:'SUP-2',controlId:'CTRL-2',requestedBy:'manager',justificationDocumented:true,authorizedApprover:false});
    expect(result.status).toBe('waiver-pending');
  });
});
