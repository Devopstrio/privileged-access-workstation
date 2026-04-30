import time
import uuid
from typing import Dict, List, Optional

class SessionManager:
    """Core engine for managing privileged administrative sessions."""
    
    def __init__(self):
        self.active_sessions = {} # session_id -> metadata
        self.session_audit_log = []

    def start_session(self, user_id: str, role: str, duration_minutes: int = 60) -> str:
        session_id = f"PAW-SESSION-{uuid.uuid4().hex[:8].upper()}"
        metadata = {
            "user_id": user_id,
            "role": role,
            "start_time": time.time(),
            "expires_at": time.time() + (duration_minutes * 60),
            "status": "ACTIVE",
            "commands": []
        }
        self.active_sessions[session_id] = metadata
        self._log_event(session_id, "SESSION_STARTED", f"User {user_id} started {role} session.")
        return session_id

    def log_command(self, session_id: str, command: str):
        if session_id in self.active_sessions:
            self.active_sessions[session_id]["commands"].append({
                "timestamp": time.time(),
                "command": command
            })
            self._log_event(session_id, "COMMAND_EXECUTED", command)

    def end_session(self, session_id: str):
        if session_id in self.active_sessions:
            self.active_sessions[session_id]["status"] = "COMPLETED"
            self._log_event(session_id, "SESSION_ENDED", "User terminated session.")
            # Move to historical store in production
            del self.active_sessions[session_id]

    def _log_event(self, session_id: str, event_type: str, details: str):
        self.session_audit_log.append({
            "timestamp": time.time(),
            "session_id": session_id,
            "type": event_type,
            "details": details
        })

class RiskEngine:
    """Evaluates risk for privileged actions based on role and context."""
    
    @staticmethod
    def evaluate_risk(role: str, action: str) -> int:
        base_risk = 10
        if "admin" in role.lower(): base_risk += 30
        if "delete" in action.lower(): base_risk += 50
        if "access" in action.lower(): base_risk += 20
        return min(base_risk, 100)

if __name__ == "__main__":
    sm = SessionManager()
    sid = sm.start_session("admin@enterprise.com", "Cloud-Admin")
    sm.log_command(sid, "kubectl delete namespace prod")
    print(f"Active Sessions: {sm.active_sessions.keys()}")
    print(f"Audit Tail: {sm.session_audit_log[-1]}")
