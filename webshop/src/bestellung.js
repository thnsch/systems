var vorname = "";
var nachname = "";
var strasse = "";
var ort = "";
var telefon = "";
var email = "";


function zeigeBestellung1() {
   var htmlViewer = "";
   
   htmlViewer += "<form name=\"HowToForm\">";
   htmlViewer += "   <table bgcolor=\""+War_color_1+"\" align=\"center\" width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"1\">";
   htmlViewer += "   <tr><td>";
   htmlViewer += "      <table style=\"background-image:url(img/grey_eceadb.jpg)\" width=\"100%\" align=\"center\" border=\"0\" cellpadding=\"2\" cellspacing=\"0\">";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td class=\"klein\" colspan=\"3\" align=\"right\" bgcolor=\"#ff9900\">";
   htmlViewer += "               <span class=\"klein\" style=\"cursor:pointer\" onClick=\"javascript:viewerHide(100, 0);\">..:: Scrollen oder hier klicken zum AUSBLENDEN ::..</span>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td width=\"35%\"></td>";
   htmlViewer += "            <td width=\"10\"></td>";
   htmlViewer += "            <td width=\"*%\"></td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td class=\"klein\"colspan=\"3\" align=\"center\">Sie befinden sich hier:&nbsp;&nbsp;&nbsp;Shop <img src=\"img/arrowRight.gif\" border=\"0\"> ERLÄUTERUNG <img src=\"img/arrowRight.gif\" border=\"0\"> Datenerfassung <img src=\"img/arrowRight.gif\" border=\"0\"> Bestellung</td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"center\" valign=\"middle\">";
   htmlViewer += "               <hr width=\"70%\" size=\"2\" align=\"center\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"left\" valign=\"middle\">";
   htmlViewer += "            <b>Bestellung direkt bei der Touristinfo Heppenheim</b></td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"left\" valign=\"top\">";
   htmlViewer += "               <u>Postanschrift</u><br/>";
   htmlViewer += "               Großer Markt 1<br/>";
   htmlViewer += "               64646 Heppenheim<br/>";
   htmlViewer += "               Telefon: (06252) 13-0<br/>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td align=\"left\" valign=\"top\">";
   htmlViewer += "               <u>Dienstgebäude</u><br/>";
   htmlViewer += "               Großer Markt 9<br/>";
   htmlViewer += "               64646 Heppenheim<br/>";
   htmlViewer += "               Telefon: (06252) 13-1171 / -1172<br/>";
   htmlViewer += "               Telefax: (06252) 13-1173";
   htmlViewer += "            </td>";
   htmlViewer += "            <td align=\"left\" valign=\"top\">";
   htmlViewer += "               <u>Öffnungszeiten</u><br/>";
   htmlViewer += "               Mo. - Do.:";
   htmlViewer += "               09.00 - 12.00 Uhr<br/>";
   htmlViewer += "               13.30 - 16.00 Uhr<br/>";
   htmlViewer += "               Freitag:";
   htmlViewer += "               09.00 - 12.00 Uhr<br/>";
   htmlViewer += "               und nach Vereinbarung";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"center\" valign=\"middle\">";
   htmlViewer += "               <hr width=\"70%\" size=\"2\" align=\"center\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"left\" valign=\"middle\">";
   htmlViewer += "               <b>Ablauf der Online-Bestellung <span class=\"klein\">(Nur per Vorkasse. Sie benötigen hierfür ein eingerichtetes E-Mail-Programm, z.B. Outlook Express.)</span></b><br/><ol><li>Nach der Bestellung (Übermittlung Ihrer Daten) senden wir Ihnen eine <i><b>Bestätigungs E-Mail</b></i>.</li>";
   htmlViewer += "               <li>Die E-Mail enthält unsere Bankverbindung und eine <i><b>Auftragsnummer</b></i> .";
   htmlViewer += "               <li>Geben Sie diese Auftragsnummer als <i><b>Verwendungszweck in Ihrer Überweisung</i></b> an.</li>";
   htmlViewer += "               <li>Sobald die Zahlung bei uns eingegangen ist, liefern wir die gewünschten Artikel aus.</li></ol>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"center\" valign=\"middle\">";
   htmlViewer += "               <hr width=\"70%\" size=\"2\" align=\"center\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"button\" value=\"Online-Bestellung\" onClick=\"checkWarenkorb()\">&nbsp;&nbsp;</p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "      </table>";
   htmlViewer += "   </form>";
   htmlViewer += "</td></tr></table>";
   
   // Darstellung Bestellung 1
   document.getElementById("viewer").innerHTML = htmlViewer;

   // Viewer einblenden
   document.getElementById("viewer").style.visibility = "visible";
   viewerShow(0, 100);
}


function zeigeBestellung2() {
   var htmlViewer = "";
   
   htmlViewer += "<form name=\"DatenForm\">";
   htmlViewer += "   <table bgcolor=\""+War_color_1+"\" align=\"center\" width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"1\">";
   htmlViewer += "   <tr><td>";
   htmlViewer += "      <table style=\"background-image:url(img/grey_eceadb.jpg)\" width=\"100%\" align=\"center\" border=\"0\" cellpadding=\"2\" cellspacing=\"0\">";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td class=\"klein\" colspan=\"3\" align=\"right\" bgcolor=\"#ff9900\">";
   htmlViewer += "               <span class=\"klein\" style=\"cursor:pointer\" onClick=\"javascript:viewerHide(100, 0);\">..:: Scrollen oder hier klicken zum AUSBLENDEN ::..</span>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td width=\"35%\"></td>";
   htmlViewer += "            <td width=\"10\"></td>";
   htmlViewer += "            <td width=\"*%\"></td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td class=\"klein\" colspan=\"3\" align=\"center\">Sie befinden sich hier:&nbsp;&nbsp;&nbsp;Shop <img src=\"img/arrowRight.gif\" border=\"0\"> Erläuterung <img src=\"img/arrowRight.gif\" border=\"0\"> DATENERFASSUNG <img src=\"img/arrowRight.gif\" border=\"0\"> Bestellung</td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr id=\"tr_meldung\" style=\"display:none\">";
   htmlViewer += "            <td colspan=\"3\" align=\"center\"><p id=\"p_meldung\">Bestellung</p></td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"center\" valign=\"middle\">";
   htmlViewer += "               <hr width=\"70%\" size=\"2\" align=\"center\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><b>Bitte füllen Sie die folgenden Felder aus</b></p><br/>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>Nachname</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"text\" name=\"input_nachname\"></p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>Vorname</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"text\" name=\"input_vorname\"></p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>Strasse und Hausnummer</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"text\" name=\"input_strasse\"></p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>Postleitzahl und Ort</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"text\" name=\"input_ort\"></p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>Telefonnummer</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"text\" name=\"input_telefon\"></p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"2\">&nbsp;</td>";
   htmlViewer += "            <td class=\"klein\" align=\"left\" valign=\"middle\">";
   htmlViewer += "               Tagsüber zu erreichen für evtl. Rückfragen.";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>E-Mail Adresse</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <input type=\"text\" name=\"input_email\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"2\">&nbsp;</td>";
   htmlViewer += "            <td class=\"klein\" align=\"left\" valign=\"middle\">";
   htmlViewer += "               An diese Adresse wird die Bestätigungs e-Mail gesendet.";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p>Zahlung per&nbsp;&nbsp;</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p>&nbsp;&nbsp;";
   if(per_vorkasse == "yes") {
      htmlViewer += "            <input type=\"radio\" name=\"RechnungsArt\" value=\"Vorkasse\" checked>Vorkasse &nbsp;&nbsp;";
   }
   if(per_nachname == "yes") {
      htmlViewer += "            <input type=\"radio\" name=\"RechnungsArt\" value=\"Nachname\" checked>Nachname &nbsp;&nbsp;";
   }
   if(per_rechnung == "yes") {
      htmlViewer += "            <input type=\"radio\" name=\"RechnungsArt\" value=\"Rechnung\" checked>Rechnung";
   }
   htmlViewer += "               </p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"center\" valign=\"middle\">";
   htmlViewer += "               <hr width=\"70%\" size=\"2\" align=\"center\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"3\" align=\"right\" valign=\"middle\">";
   htmlViewer += "               <p><input type=\"button\" value=\"zur&uuml;ck\" onClick=\"zeigeBestellung1()\">&nbsp;&nbsp;";
   htmlViewer += "               <input type=\"button\" value=\"weiter\" onClick=\"checkDaten();\">&nbsp;&nbsp;</p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "      </table>";
   htmlViewer += "   </form>";
   htmlViewer += "</td></tr></table>";
   
   // Darstellung Bestellung 2
   document.getElementById("viewer").innerHTML = htmlViewer;

   // gemerkte Daten übernehmen falls vorhanden
   if (vorname != "") {
      document.DatenForm.input_vorname.value  = vorname;
      document.DatenForm.input_nachname.value = nachname;
      document.DatenForm.input_strasse.value  = strasse;
      document.DatenForm.input_ort.value      = ort;
      document.DatenForm.input_telefon.value  = telefon;
      document.DatenForm.input_email.value    = email;
   }
   
   // Viewer einblenden
   document.getElementById("viewer").style.visibility = "visible";
   viewerShow(0, 100);
}


function zeigeBestellung3() {
   var htmlViewer = "";
   
   htmlViewer += "<form name=\"BestellForm\">";
   htmlViewer += "   <table bgcolor=\""+War_color_1+"\" align=\"center\" width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"1\">";
   htmlViewer += "   <tr><td>";
   htmlViewer += "      <table style=\"background-image:url(img/grey_eceadb.jpg)\" width=\"100%\" align=\"center\" border=\"0\" cellpadding=\"2\" cellspacing=\"0\">";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td class=\"klein\" colspan=\"5\" align=\"right\" bgcolor=\"#ff9900\">";
   htmlViewer += "               <span class=\"klein\" style=\"cursor:pointer\" onClick=\"javascript:viewerHide(100, 0);\">..:: Scrollen oder hier klicken zum AUSBLENDEN ::..</span>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td width=\"20%\"></td>";
   htmlViewer += "            <td width=\"5%\"></td>";
   htmlViewer += "            <td width=\"25%\"></td>";
   htmlViewer += "            <td width=\"2%\"></td>";
   htmlViewer += "            <td width=\"48%\"></td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td class=\"klein\" colspan=\"5\" align=\"center\">Sie befinden sich hier:&nbsp;&nbsp;&nbsp;Shop <img src=\"img/arrowRight.gif\" border=\"0\"> Erläuterung <img src=\"img/arrowRight.gif\" border=\"0\"> Datenerfassung <img src=\"img/arrowRight.gif\" border=\"0\"> BESTELLUNG</td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr id=\"tr_meldung\" style=\"display:none\">";
   htmlViewer += "            <td colspan=\"3\" align=\"center\"><p id=\"p_meldung\">Bestellung</p></td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"5\" align=\"center\" valign=\"middle\">";
   htmlViewer += "               <hr width=\"70%\" size=\"2\" align=\"center\">";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"5\" align=\"left\" valign=\"middle\">";
   htmlViewer += "               <p><b>Ihr Auftrag</b></p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td align=\"right\" valign=\"top\">";
   htmlViewer += "               <p>Lieferanschrift</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"top\"><p>";
   htmlViewer +=                 vorname+" "+nachname+"<br/>";
   htmlViewer +=                 strasse+"<br/>";
   htmlViewer +=                 ort+"</p>";
   htmlViewer += "            </td>";
   htmlViewer += "            <td>&nbsp;</td>";
   htmlViewer += "            <td align=\"left\" valign=\"top\"><p>";
   htmlViewer += "                Telefon: "+telefon+"<br/>";
   htmlViewer += "                E-Mail : "+email+"</p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "         <tr><td colspan=\"5\">";
   htmlViewer += "            <table style=\"background-image:url(img/grey_cccccc.jpg)\" align=\"center\" width=\"100%\" border=\"0\" cellspacing=\"1\" cellpadding=\"0\">";
   htmlViewer += "               <tr>";
   htmlViewer += "                  <td width=\"14%\"></td>";
   htmlViewer += "                  <td width=\"*%\"></td>";
   htmlViewer += "                  <td width=\"10%\"></td>";
   htmlViewer += "                  <td width=\"10%\"></td>";
   htmlViewer += "                  <td width=\"10%\"></td>";
   htmlViewer += "                  <td width=\"10%\"></td>";
   htmlViewer += "               </tr>";
   htmlViewer += "               <tr>";
   htmlViewer += "                  <td align=\"left\" valign=\"middle\">Artikelnummer</td>";
   htmlViewer += "                  <td align=\"left\" valign=\"middle\">Artikel</td>";
   htmlViewer += "                  <td align=\"right\" valign=\"middle\">Einzelpreis</td>";
   htmlViewer += "                  <td align=\"center\" valign=\"middle\">Menge</td>";
   htmlViewer += "                  <td align=\"right\" valign=\"middle\">Preis</td>";
   htmlViewer += "                  <td align=\"center\" valign=\"middle\">Mwst.</td>";
   htmlViewer += "               </tr>";
   for (var i = 1; i <= kbi; i++) {
      htmlViewer += "            <tr style=\"background-image:url(img/grey_eceadb.jpg)\">";
      htmlViewer += "               <td align=\"left\" valign=\"middle\">"+document.getElementById("wka_num_"+i).firstChild.data+"</td>";
      htmlViewer += "               <td align=\"left\" valign=\"middle\">"+document.getElementById("wka_artikel_"+i).firstChild.data+"</td>";
      htmlViewer += "               <td align=\"right\" valign=\"middle\">"+(document.getElementById("wka_preis_"+i).firstChild.data / document.getElementById("wka_anzahl_"+i).firstChild.data).toFixed(2)+"</td>";
      htmlViewer += "               <td align=\"center\" valign=\"middle\">"+document.getElementById("wka_anzahl_"+i).firstChild.data+"</td>";
      htmlViewer += "               <td align=\"right\" valign=\"middle\">"+document.getElementById("wka_preis_"+i).firstChild.data+"</td>";
      htmlViewer += "               <td align=\"center\" valign=\"middle\">"+document.getElementById("wka_mwst_"+i).firstChild.data+" %</td>";
      htmlViewer += "            </tr>";
   }
   htmlViewer += "               <tr style=\"background-image:url(img/grey_eceadb.jpg)\">";
   htmlViewer += "                  <td colspan=\"4\" align=\"right\" valign=\"middle\">Gesamtpreis</td>";
   htmlViewer += "                  <td align=\"right\" valign=\"middle\">"+document.getElementById("wka_gp").firstChild.data+"</td>";
   htmlViewer += "                  <td>&nbsp;</td>";
   htmlViewer += "               </tr>";
   htmlViewer += "               <tr style=\"background-image:url(img/grey_eceadb.jpg)\">";
   htmlViewer += "                  <td colspan=\"4\" align=\"right\" valign=\"middle\">Porto und Versand</td>";
   htmlViewer += "                  <td align=\"right\" valign=\"middle\">"+document.getElementById("wka_pv").firstChild.data+"</td>";
   htmlViewer += "                  <td align=\"center\" valign=\"middle\">"+eval("steuersatz_"+PVmws)+" %</td>";
   htmlViewer += "               </tr>";
   for(var si = 1; si <= steuersaetze; si++) {
      htmlViewer += "            <tr style=\"background-image:url(img/grey_eceadb.jpg)\">";
      htmlViewer += "               <td colspan=\"4\" align=\"right\" valign=\"middle\">enthaltene Mwst. zu "+eval("steuersatz_"+si)+" %</td>";
      htmlViewer += "               <td align=\"right\" valign=\"middle\">"+document.getElementById("wka_ems_"+si).firstChild.data+"</td>";
      htmlViewer += "               <td>&nbsp;</td>";
      htmlViewer += "            </tr>";
   }
   htmlViewer += "               <tr style=\"background-image:url(img/grey_eceadb.jpg)\">";
   htmlViewer += "                  <td colspan=\"4\" align=\"right\" valign=\"middle\">Rechnungsbetrag</td>";
   htmlViewer += "                  <td align=\"right\" valign=\"middle\">"+document.getElementById("wka_rb").firstChild.data+"</td>";
   htmlViewer += "                  <td>&nbsp;</td>";
   htmlViewer += "               </tr>";
   htmlViewer += "            </table>";
   htmlViewer += "         </td></tr>";
   htmlViewer += "         <tr>";
   htmlViewer += "            <td colspan=\"5\" align=\"right\" valign=\"middle\">";
   htmlViewer += "               <br/><p><input type=\"button\" value=\"zur&uuml;ck\" onClick=\"zeigeBestellung2()\">&nbsp;&nbsp;";
   htmlViewer += "               <input type=\"button\" value=\"E-Mail\" onClick=\"sendeMail()\">&nbsp;&nbsp;</p>";
   htmlViewer += "            </td>";
   htmlViewer += "         </tr>";
   htmlViewer += "      </table>";
   htmlViewer += "   </form>";
   htmlViewer += "</td></tr></table>";
   
   // Darstellung Bestellung 3
   document.getElementById("viewer").innerHTML = htmlViewer;

   mailBody = htmlViewer;

   // Viewer einblenden
   document.getElementById("viewer").style.visibility = "visible";
   viewerShow(0, 100);
}


// gerufen von 'zeigeBestellung1()'
function checkWarenkorb() {
   if(document.getElementById("wka_rb").firstChild.data == "0.00") {
      zeigeHinweis("Der Warenkorb muss mit mindestens einem Artikel belegt werden.");
      return;
   }
   zeigeBestellung2();
}


// gerufen von 'zeigeBestellung2()'
function checkDaten() {
   if(document.DatenForm.input_nachname.value == '' || document.DatenForm.input_nachname.value.length < '2') {
      fehlerDaten('Es wurde kein Nachname angegeben!');
      document.DatenForm.input_nachname.focus();
      return;
   }
   if(document.DatenForm.input_vorname.value == '' || document.DatenForm.input_vorname.value.length < '2') {
      fehlerDaten('Es wurde kein Vorname angegeben!');
      document.DatenForm.input_vorname.focus();
      return;
   }
   if(document.DatenForm.input_strasse.value == '' || document.DatenForm.input_strasse.value.length < '2') {
      fehlerDaten('Es wurde keine Strasse mit Hausnummer angegeben!');
      document.DatenForm.input_strasse.focus();
      return;
   }
   if(document.DatenForm.input_ort.value == '' || document.DatenForm.input_ort.value == 'D-' || document.DatenForm.input_ort.value.length < '6') {
      fehlerDaten('Es wurde kein Ort mit Postleitzahl angegeben!');
      document.DatenForm.input_ort.focus();
      return;
   }
   if(document.DatenForm.input_telefon.value == '' || document.DatenForm.input_telefon.value.length < '4') {
      fehlerDaten('Es wurde keine Telefonnummer angegeben!');
      document.DatenForm.input_telefon.focus();
      return;
   }
   if(document.DatenForm.input_email.value == '' || document.DatenForm.input_email.value.indexOf('@') == '-1' || document.DatenForm.input_email.value.indexOf('.') == '-1' || document.DatenForm.input_email.value.indexOf(' ') != '-1') {
      fehlerDaten('Es wurde keine oder eine fehlerhafte E-Mail Adresse angegeben!');
      document.DatenForm.input_email.focus();
      return;
   }

   // Angaben merken
   vorname  = document.DatenForm.input_vorname.value;
   nachname = document.DatenForm.input_nachname.value;
   strasse  = document.DatenForm.input_strasse.value;
   ort      = document.DatenForm.input_ort.value;
   telefon  = document.DatenForm.input_telefon.value;
   email    = document.DatenForm.input_email.value;

   zeigeBestellung3();
}


// gerufen von 'checkDaten()'
function fehlerDaten(msg) {
   document.getElementById("p_meldung").innerHTML = msg;
   document.getElementById("p_meldung").style.color = "#ff0000";

   if(is_ie && !is_nn && !is_op && !is_ff) {
      document.getElementById("tr_meldung").style.display = "block";
   } else {
      document.getElementById("tr_meldung").style.display = "table-row";
   }
}


function sendeMail() {
   var body        = "";
   var params      = "";

   // Kundendaten
   body += "Kunde: %0A";
   body += vorname+" "+nachname+"%0A";
   body += strasse+"%0A";
   body += ort+"%0A";
   body += "Telefon: "+telefon+"%0A";
   body += "Email: "+email+"%0A%0A";

   // Artikel im Warenkorb
   for (var i = 1; i <= kbi; i++) {
      body += "Aritkelnummer: "+document.getElementById("wka_num_"+i).firstChild.data+"%0A";
      body += "Artikel: "+document.getElementById("wka_artikel_"+i).firstChild.data+"%0A";
      body += "Anzahl: "+document.getElementById("wka_anzahl_"+i).firstChild.data+"%0A";
      body += "Einzelpreis: "+(document.getElementById("wka_preis_"+i).firstChild.data / document.getElementById("wka_anzahl_"+i).firstChild.data).toFixed(2)+"%0A";
      body += "Preis: "+document.getElementById("wka_preis_"+i).firstChild.data+"%0A";
      body += "MWST: "+document.getElementById("wka_mwst_"+i).firstChild.data+" % %0A%0A";
   }

   // Rechnungsabschluss
   body += "Gesamtpreis: "+document.getElementById("wka_gp").firstChild.data+"%0A";
   body += "Porto und Versand: "+document.getElementById("wka_pv").firstChild.data+"%0A";
   for(var si = 1; si <= steuersaetze; si++) {
      body += "Enthaltene MWST zu "+eval("steuersatz_"+si)+"%25: "+document.getElementById("wka_ems_"+si).firstChild.data+"%0A";
   }
   body += "RECHNUNGSBETRAG: "+document.getElementById("wka_rb").firstChild.data+"%0A";
   
   params = "?subject=Shop-Bestellung&priority=highest&enctype=\"text/plain\"&body="+body;

   window.location.href="mailto:"+decode()+params;
}

function decode() {
   var target = "";

   for (i = 0; i < versandMail.length; i++) {
      target += String.fromCharCode(versandMail.charCodeAt(i) - offset);
   }

   return target;
}
