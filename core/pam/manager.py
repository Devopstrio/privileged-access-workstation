import time
from typing import Dict, List

class PAMManager:
    """Just-In-Time (JIT) access and role management for PAW."""
    
    def __init__(self):
        self.access_requests = {} # request_id -> status
        self.approved_roles = {} # user_id -> [active_roles]

    def request_access(self, user_id: str, role: str, reason: str) -> str:
        request_id = f"REQ-{int(time.time())}"
        self.access_requests[request_id] = {
            "user_id": user_id,
            "role": role,
            "reason": reason,
            "status": "PENDING",
            "requested_at": time.time()
        }
        return request_id

    def approve_access(self, request_id: str, approver: str):
        if request_id in self.access_requests:
            req = self.access_requests[request_id]
            req["status"] = "APPROVED"
            req["approved_by"] = approver
            
            user_id = req["user_id"]
            if user_id not in self.approved_roles:
                self.approved_roles[user_id] = []
            self.approved_roles[user_id].append(req["role"])

    def validate_jit_access(self, user_id: str, role: str) -> bool:
        return role in self.approved_roles.get(user_id, [])

if __name__ == "__main__":
    pam = PAMManager()
    rid = pam.request_access("user@enterprise.com", "DB-Admin", "Urgent production fix")
    pam.approve_access(rid, "manager@enterprise.com")
    print(f"JIT Validated: {pam.validate_jit_access('user@enterprise.com', 'DB-Admin')}")
