
# 1. Initialize Git repository
& "C:\Program Files\Git\bin\git.exe" init

# 2. Add all files
& "C:\Program Files\Git\bin\git.exe" add .

# 3. Commit changes (Try to commit, if fails due to config, set user and try again)
& "C:\Program Files\Git\bin\git.exe" commit -m "Initial commit - Netflix Clone" 
if ($LASTEXITCODE -ne 0) {
    echo "Configuring git user..."
    & "C:\Program Files\Git\bin\git.exe" config user.email "you@example.com"
    & "C:\Program Files\Git\bin\git.exe" config user.name "Your Name"
    & "C:\Program Files\Git\bin\git.exe" commit -m "Initial commit - Netflix Clone"
}

# 4. Rename branch to main
& "C:\Program Files\Git\bin\git.exe" branch -M main

# 5. Add your remote repository (ignore error if exists)
& "C:\Program Files\Git\bin\git.exe" remote add origin https://github.com/sagarhiremath-max/movies-.git

# 6. Push to GitHub
& "C:\Program Files\Git\bin\git.exe" push -u origin main
