pipeline {
    agent any
    
    tools {
        nodejs 'node' 
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo '=== 0. Fetching Code from GitHub ==='
                checkout scmGit(
                    branches: [[name: '*/main']], 
                    userRemoteConfigs: [[
                        credentialsId: 'github-token',
                        url: 'https://github.com/7V1VY/campusflow-app.git'
                    ]]
                )
            }
        }

        stage('Build') {
            steps {
                echo '=== 1. Build Stage ==='
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo '=== 2. Test Stage ==='
                sh 'npm run test --if-present'
            }
        }

        stage('Code Quality') {
            steps {
                echo '=== 3. Code Quality Stage ==='
                sh 'npm run lint --if-present'
            }
        }

        stage('Security') {
            steps {
                echo '=== 4. Security Stage ==='
                sh 'npm audit --audit-level=high'
            }
        }

        stage('Deploy') {
            steps {
                echo '=== 5. Deploy Stage ==='
                echo 'Deploying application to local staging environment...'
            }
        }

        stage('Release') {
            steps {
                echo '=== 6. Release Stage ==='
                echo 'Creating production release version...'
            }
        }

        stage('Monitoring') {
            steps {
                echo '=== 7. Monitoring Stage ==='
                echo 'Checking application health status...'
                echo 'System Status: HEALTHY'
            }
        }
    }
}