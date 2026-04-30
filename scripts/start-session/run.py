import argparse
import sys
from core.session.engine import SessionManager

def start_simulated_session(user: str, role: str):
    sm = SessionManager()
    
    print(f"--- Privileged Access Workstation Simulation ---")
    print(f"Authenticating User: {user}")
    print(f"Verifying Device Posture... [HARDENED]")
    print(f"Checking JIT Approval for Role: {role}... [APPROVED]")
    
    sid = sm.start_session(user, role)
    print(f"[SUCCESS] Session Established: {sid}")
    print(f"Status: ENCRYPTED_TUNNEL_ACTIVE")
    print(f"Monitoring: COMMAND_AUDIT_ENABLED")
    
    # Mock some commands
    sm.log_command(sid, "az login --service-principal")
    sm.log_command(sid, "az group list")
    
    print(f"\nAudit Log Tail:")
    for log in sm.session_audit_log:
        print(f"[{log['type']}] {log['details']}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--user", default="admin@enterprise.com")
    parser.add_argument("--role", default="Cloud-Architect")
    args = parser.parse_args()
    start_simulated_session(args.user, args.role)
