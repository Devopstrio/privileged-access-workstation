module "paw_db" {
  source = "./modules/database"

  db_name = "paw_audit_metadata"
}

module "session_cache" {
  source = "./modules/redis"

  cluster_mode = false
}

module "paw_monitoring" {
  source = "./modules/monitoring"

  retention_days = 365
}

resource "kubernetes_namespace" "paw" {
  metadata {
    name = "privileged-access-workstation"
    labels = {
      "security.paw/hardened" = "true"
    }
  }
}

resource "kubernetes_config_map" "paw_policies" {
  metadata {
    name      = "paw-access-policies"
    namespace = kubernetes_namespace.paw.metadata[0].name
  }

  data = {
    "zero-trust-baseline.json" = jsonencode({
      version = "1.0.0"
      mfa     = "REQUIRED"
      jit     = "ENABLED"
      recording = "ALWAYS"
    })
  }
}
