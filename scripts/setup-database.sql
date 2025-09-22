-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    username TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create pet_profiles table
CREATE TABLE IF NOT EXISTS pet_profiles (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL,
    pet_experience TEXT,
    pet_type TEXT,
    pet_name TEXT,
    pet_breed TEXT,
    pet_gender TEXT,
    pet_dob DATE,
    pet_weight REAL,
    pet_neutered TEXT,
    pet_activity TEXT,
    pet_conditions JSONB,
    pet_priorities JSONB,
    pet_routines JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_pet_profiles_user_id ON pet_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
