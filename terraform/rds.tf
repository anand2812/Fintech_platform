module "db" {
  source = "terraform-aws-modules/rds/aws"

  identifier = "fintech-db"

  engine            = "postgres"
  engine_version    = "14"
  instance_class    = "db.t3.micro"
  allocated_storage = 20

  db_name  = "fintech"
  username = "dbadmin"
  port     = "5432"

  iam_database_authentication_enabled = true

  vpc_security_group_ids = [module.vpc.default_security_group_id]

  tags = {
    Environment = "dev"
    Project     = "fintech-ops"
  }

  subnet_ids = module.vpc.private_subnets
  family     = "postgres14"
  
  deletion_protection = false
  skip_final_snapshot = true
}
