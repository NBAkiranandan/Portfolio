begin;
-- Set a password separately in the SQL editor. Never commit credentials.
create role portfolio_writer login noinherit;
grant usage on schema portfolio_feedback to portfolio_writer;
grant select, insert, update, delete on all tables in schema portfolio_feedback to portfolio_writer;
create policy feedback_server on portfolio_feedback.entries for all to portfolio_writer using (true) with check (true);
create policy feedback_server on portfolio_feedback.sessions for all to portfolio_writer using (true) with check (true);
create policy feedback_server on portfolio_feedback.limits for all to portfolio_writer using (true) with check (true);
commit;
