To run application,

add appsettings.json in root folder of backend and below should be the content in it

{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*",

  "Jwt": {
    "Key": "<YOUR_SECRET_KEY>",
    "Issuer": "ChatApp",
    "Audience": "ChatAppUsers",
    "ExpiryMinutes": 60
  },

  "MongoDB": {
    "ConnectionString": "<YOUR_MONGODB_CONNECTION_STRING>",
    "Database": "<YOUR_DATABASE_NAME>",
    "UserCollection": "Users",
    "OtpCollection": "OtpRecords"
  },

  "Cloudinary": {
    "CloudName": "<YOUR_CLOUDINARY_CLOUD_NAME>",
    "ApiKey": "<YOUR_CLOUDINARY_API_KEY>",
    "ApiSecret": "<YOUR_CLOUDINARY_API_SECRET>"
  }
}


run frontend and backend seperatly


