-- Up Migration
ALTER TABLE accounts ADD CONSTRAINT accounts_user_type_unique UNIQUE(user_id,account_type)

-- Down Migration
ALTER TABLE accounts DROP CONSTRAINT accounts_user_type_unique