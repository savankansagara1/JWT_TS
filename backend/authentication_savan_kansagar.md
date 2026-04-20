# User Stories - Authentication System

## 1. Registration Stories

**As a new visitor**  
I want to create an account with my name, email and password  
So that I can access personalized features  

**As a user**  
I want all registration fields to be required  
So that incomplete profiles aren't created  

**As a user**  
I want email format validation  
So that invalid emails don't get saved  

**As a user**  
I want strong password requirements  
So that my account stays secure  

**As a system admin**  
I want to check if email already exists  
So that duplicate accounts aren't created  

**As a new user**  
I want to solve an image captcha  
So that bots can't create fake accounts  

## 2. Login Stories

**As a registered user**  
I want to login with email and password  
So that I can access my account  

**As a user**  
I Want to know if my email exists immediately  

**As a user**  
I want live password validation  
So that I correct mistakes before submitting  

**As a returning user**  
I want image captcha during login  
So that my account stays protected from bots  

**As a user**  
I want JWT token after successful login  
So that I stay logged in across pages  

**As a user**  
I want a "Forgot Password" option  
So that I can recover access if needed  

## 3. Captcha Stories

**As a system**  
I want to generate 4 random images  
So that users pick the correct one  

**As a user**  
I want 60 seconds to solve captcha  
So that I have enough time  

**As a fast user**  
I want bonus captcha if solved under 3 seconds  
So that quick thinkers get challenged  

**As a system**  
I want captcha to expire after 1 minute  
So that stalled attempts don't hang  

**As a security system**  
I want to track failed attempts  
So that repeated failures lock out bots  

## 4. Forgot Password Stories

**As a user**  
I want to click "Forgot Password" from login  
So that I get directed to recovery  

**As a user**  
I want to enter email on recovery page  
So that I get reset instructions  

**As a user**  
I want new password + confirm password fields  
So that I set secure password  

**As a user**  
I want validation that passwords match  
So that typos don't lock me out  

**As a system**  
I want to limit 3 reset attempts per user  
So that brute force attacks fail  

**As a security system**  
I want 7-day lockout after 3 failed resets  
So that abusers can't spam recovery  

**As a user**  
I want password reset link to expire  
So that old links can't be misused  
