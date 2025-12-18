
;
; $CmdLine[0] : delivers the parameter amount
;


; if the first parameter is "custom", indicates that a custom string was handed over
if $CmdLine[1] = "custom" then
    $parameter_start_index = 2
else
    $parameter_start_index = 1
endif

For $i = $parameter_start_index To $CmdLine[0]
    Send ($CmdLine[$i] )

    ; insert a blank, if a custom-string was handed over and there is a next parameter
    if $CmdLine[1] = "custom" and $i < $CmdLine[0] then
        Send (" ")
    endif
Next



; remove the leading scriptname in $CmdLineRaw
; $myParams = StringTrimLeft ( $CmdLineRaw, StringLen("@ScriptName")+1 )
; Send ( $myParams )


; ALT + TAB
; Send ( "!{TAB}" )

; Sleep ( 1000 )
; Send($CmdLine[1])
; Send("{ENTER}")
; Send($CmdLineRaw)









