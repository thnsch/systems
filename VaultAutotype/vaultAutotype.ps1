
<# 
.SYNOPSIS
.DESCRIPTION
    Simulates auto-type functionality like in KeePass.
    The secrets will be read from the Thycotic Secret Server using the REST API with oAuth.
.PARAMETER 
.COMPONENT
.LINK
	API reference: https://passwords.DOMAIN.net/Documents/restapi/TokenAuth/
.EXAMPLE
	
.NOTES
#>

[CmdletBinding()]

param (
	[String] $folderId = '65'
)

# set TLS1.2
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12


#####################################
# Parameter
#####################################

$consoleMode = "pwd"     # pwd2clip | pwd | usr | usr-pwd
$maxNumberOfRecords = "50"

$baseUrl = "https://passwords.DOMAIN.net"

$oAuthUri        = "$baseUrl/oauth2/token"
$oAuthRefreshUri = "$baseUrl/oauth2/refresh"
$global:domPwdSecure = ""
$global:token = ""
$global:headers = @{}

$apiUri     = "$baseUrl/api/v1"
$folderUri  = "$apiUri/folders"
$secretsUri = "$apiUri/secrets"

# $global:secretInfoAll = [ordered]@{}
[System.Collections.ArrayList] $global:secretInfoAll = @()
$logfile = "$PSScriptRoot\log\log.txt"

$autoIt       = "$PSScriptRoot\autoIt\AutoIt3_x64.exe"
$autoItScript = "$PSScriptRoot\autoIt\vaultAutotype.au3"


# if not exists, create logfile incl. subfolder 
if (-not (Test-Path $logfile)) { New-Item -Force -Type File $logfile  >$null }

#####################################
# Functions
#####################################

function myLog { 
	param(
		[String] $message,
		[System.Management.Automation.ErrorRecord] $exception
	)
	Get-Date -Format "yyyy-MM-dd HH:mm:ss" | Out-File -FilePath $logfile -Append
	Write-Output $message   | Tee-Object -FilePath $logfile -Append
	Write-Output $exception | Out-File -FilePath $logfile -Append
	Start-Sleep 2
}

function loadEnv {
	myLog "Request token and load content."
	# get a token and set $global:headers for authentication
	getToken
	# read entries from SecretStore recursive
	$global:secretInfoAll.Clear()
	getEntries -folderId $folderId
}

function getToken {
	# $domUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
	# $secPwd = Get-Content -Path "$PSScriptRoot\pwd" | ConvertTo-SecureString
	# $bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secPwd)
	# $domPwd = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)

	# get the username of the current login
	$domUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name

	# get the password of the current login as SecureString and keep it in memory
	if (! $global:domPwdSecure) {
		$credObj = Get-Credential -UserName $domUser -Message "Authentication"
		$global:domPwdSecure = $credObj.Password
	}
	# decrypt the password for usage
	$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($global:domPwdSecure)
	$domPwd = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)

	$creds = @{
		username = $domUser
		password = $domPwd
		grant_type = "password"
	}

	try {
		$response = Invoke-RestMethod $oAuthUri -Method 'Post' -Body $creds
		$global:token = $response.access_token
	} catch {
		myLog "getToken: Token request failed." $_
		Read-Host -p "Press enter to exit..."
		exit
	}

	$global:headers = @{ 'Authorization' = "Bearer $token" }

	Clear-Variable -Name ("domUser", "bstr", "domPwd")
}

function getEntries {
	param(
		[String] $folderId
	)

	### handle folders
	# get folder content including subfolders
	try {
		$folderEndpoint = "$folderUri/${folderId}?getAllChildren=true"
		$folderInfo = Invoke-RestMethod $folderEndpoint -Headers $headers
	} catch {
		myLog "getEntries: Read folder content failed." $_
		Read-Host -p "... Press enter to exit."
		exit
	}
	$folderPath = $folderInfo.folderPath

	# get the subfolders and call getEntries for each one
	if ($folderInfo.childFolders) {
		foreach ($folder in $folderInfo.childFolders) {
			getEntries -folderId $folder.id
		}
	}
	
	### handle secrets
	# get the secrets in this folder
	try {
		$secretsEndpoint = "${secretsUri}?filter.folderId=$folderId&take=$maxNumberOfRecords"
		$secretsInfo = Invoke-RestMethod $secretsEndpoint -Headers $headers
	} catch {
		myLog "getEntries: Read secrets failed." $_
		Read-Host -p "... Press enter to exit."
		exit
	}

	# extract and store the metadata of the secrets (IDs,names)
	$secretsInfo.records | ForEach-Object {
		$secretMetadata = @{
			secretId   = $_.id 
			secretName = $_.name
			folderId   = $_.folderId
			folderPath = $folderPath
		}
		# $global:secretInfoAll.Add($_.id, $secretMetadata.Clone())
		$global:secretInfoAll.Add($secretMetadata.Clone())  > $null
	}
}

function escForSendkey {
	param(
		[String] $escString
	)

	$escString = $escString.Replace("+","{+}")
	$escString = $escString.Replace("^","{^}")
	$escString = $escString.Replace("%","{%}")
	$escString = $escString.Replace("(","{(}")
	$escString = $escString.Replace(")","{)}")
	# additional for AutoIT
	$escString = $escString.Replace("!","{!}")
	$escString = $escString.Replace("#","{#}")

	return $escString
}

#####################################
# Main
#####################################

# get token and read entries
loadEnv

:labelMenu while ($true) {
	Clear-Host
	# print entries; $secretInfoAll is ordered, use index to print and access
	$currentFolderId = ""
	for ($index = 0; $index -lt $secretInfoAll.Count; $index++) {
		if ($currentFolderId -ne $secretInfoAll[$index].folderId) {
			$currentFolderId = $secretInfoAll[$index].folderId
			Write-Output ("`n***** " + $secretInfoAll[$index].folderPath)
		}
		Write-Output (" {0,-5} {1}" -f $index, $secretInfoAll[$index].secretName)
	}
	# print controls
	Write-Output ("`n***** " + "Controls")
	Write-Output (
		" |-7| M: usr |-8| M: pwd      |-9| M: usr+pwd  `n" + 
		" |-4|        |-5|             |-6| Custom  `n" +  
		" |-1| Exit   |-2| M: pwd2clip |-3| Reload  `n"    
    )

	# Choose position in the menu (== index of $secretInfoAll)
	# restrict input: force numeric
	try { 
		# When the input is empty, Powershell will assign '0'
		# To avoid this, $choice will be defined as [string] and then casted to [int32]
		[string]$choice = Read-Host -p "`n[Mode: $consoleMode] Choose from the menu"
		# Check for empty input: The next line will throw an exception if $choice is empty.
		$choice.ToInt32($null) >$null
		[int32]$choice = $choice
	}
	catch { 
		myLog "Invalid input."
		continue labelMenu 
	}

	# restrict input: valid numbers
	switch ($choice) {
		-1 { exit }
		-2 { $consoleMode = "pwd2clip"; continue labelMenu }
		-3 { loadEnv; continue labelMenu }
		-6 { 
			# "add custom..."; Start-Sleep 2; continue labelMenu 
			$customString = Read-Host -p "`nEnter something to type"
			$customString = escForSendkey -escString $customString
			& $autoIt $autoItScript "!{TAB}"; Start-Sleep 1		
			& $autoIt $autoItScript "custom" $customString
			continue labelMenu
		}
		-7 { $consoleMode = "usr"; continue labelMenu }
		-8 { $consoleMode = "pwd"; continue labelMenu }
		-9 { $consoleMode = "usr-pwd"; continue labelMenu }
		{ $_ -lt 0 }  { myLog "Out of range, too less."; continue labelMenu }
		{ $_ -gt $secretInfoAll.Count - 1 } { myLog "Out of range, too much."; continue labelMenu }
		Default {  }
	}

	try {
		# read secret from SecretStore
		$secretUri = "$secretsUri/" + $secretInfoAll[$choice].secretId
		$secret = Invoke-RestMethod $secretUri -Headers $headers
	} catch {
		myLog "Token might be expired. Requesting new token..." $_
		getToken
		continue labelMenu
	}
	
	# extract user and password
	$myUsername = ($secret.items | where {$_.fieldName -eq 'Username'}).itemValue
	$myPassword = ($secret.items | where {$_.fieldName -eq 'Password'}).itemValue
	# escape special characters
	$myPasswordEsc = escForSendkey -escString $myPassword

	# send ALT+Tab
	& $autoIt $autoItScript "!{TAB}"
	Start-Sleep 1

	# send user/password
	switch ($consoleMode) {
		"pwd2clip" {
			$myPassword | clip.exe
		}
		"usr" {
			# send content
			& $autoIt $autoItScript $myUsername
		}
		"pwd" {
			# send content
			& $autoIt $autoItScript $myPasswordEsc
		}
		"usr-pwd" {
			# send content
			& $autoIt $autoItScript $myUsername "{TAB}" $myPasswordEsc

		}
		Default {}
	}

	# set automatically back to pwd-mode
	$consoleMode = "pwd"

	# remove information from memory
	Clear-Variable -Name ("secret", "myUsername", "myPassword", "myPasswordEsc")
}

