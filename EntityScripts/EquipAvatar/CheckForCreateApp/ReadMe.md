This one has checks to see if the player is clicking the entity in the create app to edit it, this would prevent opening a window which could potentially close the create app. 

Checks for the following:
* Has user selected the entity with the create app
* Is the user a certain distance from the entity
* is the user holding CTRL or SHIFT

If any of those states are true, the script will not open a pop up window

Checking if create app doesn't work on release 2026.04.01

UserData JSON

{
  "avatarUrl": "http://example.com/example.fst",
}