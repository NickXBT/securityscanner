# Demo Python file — synthetic values only (triggers R2 & R5)
def find_user(cursor, user_id):
    secret = "demo_fake_python_secret_value"
    query = "SELECT * FROM users WHERE id = " + user_id
    cursor.execute(query)
    return cursor.fetchone()
