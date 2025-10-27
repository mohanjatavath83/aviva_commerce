const { Client } = require('pg');

async function fetchData() {
  const client = new Client({
    host: 'psql-cargoeslogistics-flex-dr-03.postgres.database.azure.com',
    port: 5432,           
    user: 'db-CargoesLogistics_NPM_postgres-prod_ro', 
    password: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6InlFVXdtWFdMMTA3Q2MtN1FaMldTYmVPYjNzUSIsImtpZCI6InlFVXdtWFdMMTA3Q2MtN1FaMldTYmVPYjNzUSJ9.eyJhdWQiOiJodHRwczovL29zc3JkYm1zLWFhZC5kYXRhYmFzZS53aW5kb3dzLm5ldCIsImlzcyI6Imh0dHBzOi8vc3RzLndpbmRvd3MubmV0LzJiZDE2YzliLTdlMjEtNDI3NC05YzA2LTc5MTlmNzY0N2JiYi8iLCJpYXQiOjE3NjE1NDcyMDIsIm5iZiI6MTc2MTU0NzIwMiwiZXhwIjoxNzYxNTUyNjQ2LCJhY3IiOiIxIiwiYWlvIjoiQVhRQWkvOGFBQUFBUVh6Qnh0U0tFYVlrZXVhaGNzMjArbSs3RFI2c1Z0OVVYKzN4N1ZTOEEyT1V1RHZGQTRYUU9FZjgvaUZXWGNQTjlEbDVXcWJ3Wm5WYWhsdzNRVXdwb29vRHA4Q2xFNlRsUWxlWEMrdEgza1JYdmJEZWpHUjlPbEd6aGhFdEwveTV1SXhTZWUwZG9qam1DMXVuUmpPUXh3PT0iLCJhbXIiOlsicHdkIiwibWZhIl0sImFwcGlkIjoiMDRiMDc3OTUtOGRkYi00NjFhLWJiZWUtMDJmOWUxYmY3YjQ2IiwiYXBwaWRhY3IiOiIwIiwiZmFtaWx5X25hbWUiOiJKYXRhdmF0aCIsImdpdmVuX25hbWUiOiJNb2hhbiIsImdyb3VwcyI6WyJhODA1YzYwMi02OGIxLTQ1NGItYmNjNy0yMjBiOWI3OTMyNDYiLCIyNGM3NDcwNi1kNDcwLTRhYmMtOWI0ZS1hOGQwMTIwYjFjOTciLCIwYjZkNzMxNy04ZThkLTRlNWEtYTJhNy0yMGJiZGY0ZGU3OGMiLCJmMzdmNGYxOC0wYzJmLTQ1ZGUtOWFjMC02NDczOTQ2MTk4MTMiLCJmZDNkYWExOC0wOTQyLTRiZTItYWUzZS0xZmYyOTVmZTUwMDUiLCJjNmNiMTUxYy0xMmFhLTQxMzItOTc0Yy1lNzZjNmRkMjFhMTQiLCJmYjgwZWQyMC1kNzNmLTQzZjEtOTc5Yy1iMjI4N2NmMzhjMzMiLCJlODdmZmIyNC0yZTUxLTRjMGUtYjBmZi05YzRkZDViZDBiMTUiLCI0MWJkYTEzMi1iOWFhLTQ0N2ItOGNlNi1iNjAxNmNiZDFjNmYiLCJlYWYyNjYzYi04NmQ0LTRiNzEtYmUyYS1mMWNlMTRmNjA3Y2EiLCI2ODQxMTE1Mi03NmUzLTRmZDMtYjMwMS01Y2Q3NmY5Yjk1MDMiLCJmMDYzZDI1OC1kYjQ0LTQzY2UtYWZkZi1mMjE2YzQ4MTgwZTEiLCIzZDA5Y2I2MC0wNWQwLTQ1YzYtODM2Ny1kMTU5NDI1OTM5ZWQiLCI4MGIyZTg3YS0yYjIyLTRhZjYtYTk2Mi1kZTI4MTM2OGU2YTMiLCIyMzMwZWM4NC02NWM1LTQ4NjUtOGE4MC04NjYxNjMzMjdiODkiLCIxYWM2OTk4OS1kOTA1LTQxMjItYjc4MS1mMWJkZTMzN2E0YTMiLCIwMTE3OGM5Yi01ZWM4LTQyMzctOTUxNi0wOTY3MTY0MDAxYjEiLCI0NDhiZWJhZC1jMzk0LTQ1ZWEtODNiOS1iZWUzZmFhMWUxZDgiLCIyNDUyYzRhZS03Yzk5LTQzYWMtOWRmZS0yMzBiZWJiMjgyNzciLCI5MzVmY2ZiYy1iOGU3LTRmNmItOGRlMC1jMTM1NjdkNTMyZGEiLCJlZGRiMDFjYS05MWNkLTRmNGMtOTU3Ny03ZTc5MzRlZGM4ZTIiLCJjZmNjZDljZi1kYzE5LTRkZWQtODFjZi04MmNhY2ZmNjQ1ODUiLCI1MDZkMGJkNy1iMzUwLTRmZTQtOWYyYi1jZTY2NmRmNWI1MjQiLCIxZWU1ODNkZi1iMmUyLTQ2YjMtOGIzMy02ZWM3OWE3MjA5NTAiLCI2YmJiMTdlMS1hYjczLTQ1NGItODBmZC04MDRhODA0NTk4MDciLCJjMzI0NmFlZi0yZTQ1LTQ4YTctOGYzZC01YWE0Y2Y1Y2M3OTkiLCJiZjU4ZTNmMS1lYzBjLTQ4YzktOTM0NS0yNWVjNmVkZDkxMDYiLCI0MDJkNTFmZi03M2E5LTQxNTEtYjk1NC1lNGRlMDY4YTBjN2UiXSwiaWR0eXAiOiJ1c2VyIiwiaXBhZGRyIjoiMTM5Ljg0LjE3My43MSIsIm5hbWUiOiJNb2hhbiBKYXRhdmF0aCIsIm9pZCI6IjA2ZmJhMzUwLThlMWEtNGY4Ny05MjI0LTQ0NjBmNzMzMWFhOCIsIm9ucHJlbV9zaWQiOiJTLTEtNS0yMS0yNDMyMDg5MzEwLTY2MjUyNjU0LTI3NDMyMzU4ODgtNDQ2ODYiLCJwdWlkIjoiMTAwMzIwMDIwOEM1RjI3OCIsInJoIjoiMS5BWE1BbTJ6Ukt5Ri1kRUtjQm5rWjkyUjd1MURZUEJMZjJiMUFsTlhKOEh0X29nTVFBWFZ6QUEuIiwic2NwIjoidXNlcl9pbXBlcnNvbmF0aW9uIiwic2lkIjoiMDA5YTlhMzktNjdmZi05NGE4LWUxM2EtNjFjYjRhNjcyZGY5Iiwic3ViIjoicGVWT0ZENC1HdGJGMWVuWlFhVnJEZFV1Qm8wNzdIbkpfN2QyRkFXX2NpVSIsInRpZCI6IjJiZDE2YzliLTdlMjEtNDI3NC05YzA2LTc5MTlmNzY0N2JiYiIsInVuaXF1ZV9uYW1lIjoiTW9oYW4uSmF0YXZhdGhAZHB3b3JsZC5jb20iLCJ1cG4iOiJNb2hhbi5KYXRhdmF0aEBkcHdvcmxkLmNvbSIsInV0aSI6ImFWOUlQVHFPemthdDJaaF9qRWdCQUEiLCJ2ZXIiOiIxLjAiLCJ4bXNfYWN0X2ZjdCI6IjMgNSIsInhtc19mdGQiOiJEeThJUFZON2QwM3RpaU9ackROTlFIeVJWRkJiLURhWS1aUUN4TldSZk0wQlpYVnliM0JsZDJWemRDMWtjMjF6IiwieG1zX2lkcmVsIjoiMSA2IiwieG1zX3N1Yl9mY3QiOiI0IDMifQ.MX_yjznKUZacghg4DWBfINvPQXnKyHZHudu9IJWu7kFZqcd_uxm9GVb0YtkWMglGq30vWNm_G2K60nHR7olWeTpR3FPTWby-wqSkijZ5C5jf5VBnR8l81XImFLoBo80v5V3e4xVlBdO0fyEjHSs54WiUT8xmt_V3gC1E0zsJrHYP5dNKx_elxNmeP-D5WzSP04bmsuTfN23QHbLjwe-0i-ib23BGu9Zshv2f6Wx1NCYrFOB0tNGewe30xkqaJnUuZVByI79b11lDPCWoYX6ZTjQTn03CPiKyxujAeLAi2qmV9jXnViKkFE1_sZ6Se45YO1jjp_sO02l11JGJw_pdrg', 
    database: 'exchange_rates',
    ssl: {
      rejectUnauthorized: false
    }
  });

  const query = `
  WITH date_range AS (
      SELECT 
          generate_series(
              (SELECT MIN(created_at)::date FROM exchange_rates.exchange_rates_history),
              (SELECT MAX(created_at)::date FROM exchange_rates.exchange_rates_history),
              INTERVAL '1 day'
          )::date AS date
  ),
  existing_dates AS (
      SELECT DISTINCT created_at::date AS date
      FROM exchange_rates.exchange_rates_history
  )
  SELECT date_range.date AS missing_date
  FROM date_range
  LEFT JOIN existing_dates
  ON date_range.date = existing_dates.date
  WHERE existing_dates.date IS NULL
  ORDER BY missing_date;
`;

try {
  await client.connect();
  console.log('Connected to PostgreSQL database');

  const res = await client.query(query);
  if (res.rows.length === 0) {
    console.log('✅ No missing dates found. Data is continuous.');
  } else {
    console.log('⚠ Missing Dates:');
    res.rows.forEach(row => console.log(row.missing_date));
  }

} catch (err) {
  console.error('Error executing query:', err.stack);
} finally {
  await client.end();
  console.log('Database connection closed');
}
}

fetchData();
