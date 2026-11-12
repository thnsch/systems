var agt=navigator.userAgent.toLowerCase();
var is_nn = (agt.indexOf("netscape") != -1);
var is_ie = (agt.indexOf("msie") != -1);
var is_op = (agt.indexOf("opera") != -1);
var is_ff = (agt.indexOf("firefox") != -1);

var kbi = 1;             // warenKorB-Index
var anzahl_ok = true;     // kein Warenkorbeintrag falls die Bestellmenge zu hoch ist

// Parameter
// wert_g : interne Artikelgruppenkennung (1, 2, ...)
// wert_a : interne Artikelkennung (1, 2, ...)
// wert_b : gewünschte Artikelanzahl
function ArtikelAnzahl(wert_g, wert_a, wert_b) {
   document.getElementsByName("preis_artikel_"+wert_a)[0].value = (eval("G"+wert_g+"_A"+wert_a+"_pre")*wert_b).toFixed(2);
}

// Parameter
// wert_g : interne Artikelgruppenkennung (1, 2, ...)
// wert_a : interne Artikelkennung (1, 2, ...)
function KorbBelegen(wert_g, wert_a) {
   // Gewünschte Anzahl des Artikels ist ungültig?
   if (anzahl_ok != true) {
      anzahl_ok = true;
      return;
   }

   for(kbi = 1; kbi <= waranz; kbi++) {
      if(document.getElementById("wka_preis_"+kbi).firstChild.data == 0) {
         document.getElementById("wka_num_"+kbi).firstChild.data = eval("G"+wert_g+"_A"+wert_a+"_num");
         document.getElementById("wka_artikel_"+kbi).href = "javascript:zeigeDetails("+wert_g+","+wert_a+");";
         document.getElementById("wka_artikel_"+kbi).firstChild.data = eval("G"+wert_g+"_A"+wert_a+"_art");
         document.getElementById("wka_anzahl_"+kbi).firstChild.data = eval("document.form_artikel_"+wert_a+".anzahl_artikel_"+wert_a+".value");
         document.getElementById("wka_preis_"+kbi).firstChild.data = eval("document.form_artikel_"+wert_a+".preis_artikel_"+wert_a+".value");
         document.getElementById("wka_mwst_"+kbi).firstChild.data = eval("steuersatz_"+eval("G"+wert_g+"_A"+wert_a+"_mws")+"");
         if(is_ie && !is_nn && !is_op && !is_ff) {
            document.getElementById("wka_"+kbi).style.display = "block";
         } else {
            document.getElementById("wka_"+kbi).style.display = "table-row";
         }
         document.getElementById("wka_gp").firstChild.data = (eval(document.getElementById("wka_gp").firstChild.data) + eval(document.getElementById("wka_preis_"+kbi).firstChild.data)).toFixed(2);
         break;
      } else {
      	if(kbi == waranz) {
      	   zeigeHinweis("Der Warenkorb kann nur mit "+waranz+" Artikeln belegt werden.");
         	return;
      	}
      }
   }
   document.getElementById("wka_rb").firstChild.data = (eval(document.getElementById("wka_gp").firstChild.data) + eval(document.getElementById("wka_pv").firstChild.data)).toFixed(2);
   location.href="#warenkorb";
   KorbMwst();
}

function KorbLeeren(wert_d) {
   for(var kli = wert_d; kli <= kbi; kli++) {
      if(kli == kbi) {
         document.getElementById("wka_num_"+kbi).firstChild.data = "-";
         document.getElementById("wka_artikel_"+kbi).href = "#";
         document.getElementById("wka_artikel_"+kbi).firstChild.data = "-";
         document.getElementById("wka_anzahl_"+kbi).firstChild.data = "-";
         document.getElementById("wka_preis_"+kbi).firstChild.data = "0";
         document.getElementById("wka_mwst_"+kbi).firstChild.data = "-";
      } else {
         document.getElementById("wka_num_"+kli).firstChild.data = document.getElementById("wka_num_"+(kli+1)).firstChild.data;
         document.getElementById("wka_artikel_"+kli).href = document.getElementById("wka_artikel_"+(kli+1)).href;
         document.getElementById("wka_artikel_"+kli).firstChild.data = document.getElementById("wka_artikel_"+(kli+1)).firstChild.data;
         document.getElementById("wka_anzahl_"+kli).firstChild.data = document.getElementById("wka_anzahl_"+(kli+1)).firstChild.data;
         document.getElementById("wka_preis_"+kli).firstChild.data = document.getElementById("wka_preis_"+(kli+1)).firstChild.data;
         document.getElementById("wka_mwst_"+kli).firstChild.data = document.getElementById("wka_mwst_"+(kli+1)).firstChild.data;
      }
   }
   document.getElementById("wka_"+kbi).style.display = "none";
   kbi--;
   document.getElementById("wka_gp").firstChild.data = "0.00";
   for(var kni = 1; kni <= kbi; kni++) {
      document.getElementById("wka_gp").firstChild.data = (eval(document.getElementById("wka_gp").firstChild.data) + eval(document.getElementById("wka_preis_"+kni).firstChild.data)).toFixed(2);
   }
   if(document.getElementById("wka_gp").firstChild.data == 0) {
      document.getElementById("wka_rb").firstChild.data = "0.00";
   } else {
      document.getElementById("wka_rb").firstChild.data = (eval(document.getElementById("wka_gp").firstChild.data) + eval(document.getElementById("wka_pv").firstChild.data)).toFixed(2);
   }
   KorbMwst();
}

function KorbMwst() {
   for(var wsr = 1; wsr <= steuersaetze; wsr++) {
      document.getElementById("wka_ems_"+wsr).firstChild.data = "0.00";  // Enthaltene MehrwertSteuer reinitialisieren
   }
   for(var mwi = 1; mwi <= kbi; mwi++) {
      for(var wsi = 1; wsi <= steuersaetze; wsi++) {
      	if(document.getElementById("wka_mwst_"+mwi).firstChild.data == eval("steuersatz_"+wsi+"")) {
         	document.getElementById("wka_ems_"+wsi).firstChild.data = (eval(document.getElementById("wka_ems_"+wsi).firstChild.data) + eval(document.getElementById("wka_preis_"+mwi).firstChild.data) - eval(document.getElementById("wka_preis_"+mwi).firstChild.data)/(eval("steuersatz_"+wsi+"")/100+1)).toFixed(2);
      	}
      }
   }
   if(kbi == 0) {
      document.getElementById("wka_ems_"+PVmws).firstChild.data = "0.00";
   } else {
      document.getElementById("wka_ems_"+PVmws).firstChild.data = (eval(document.getElementById("wka_ems_"+PVmws).firstChild.data) + eval(PouVe) - eval(PouVe)/(eval("steuersatz_"+PVmws+"")/100+1)).toFixed(2);
   }
}

// Parameter
// wert_g       : interne Artikelgruppenkennung (1, 2, ...)
// zaehlerStart : mit welcher internen Artikelkennung (1, 2, ...) beginnt die Ausgabe
function zeigeProdukte(wert_g, zaehlerStart) {
   var htmlProdukte = "";      // fuer die HTML-Inhalte der Artikeldarstellung
   document.getElementById("produkte").innerHTML = "";  // Initialisierung

   // Zur Festlegung der Artikel pro Seite/Ansicht
   var zaehlerEnde = eval("G"+wert_g+"_Aanz");
   var weiterStart = 0;
   var zurueckStart = 0;


   // Die Überschrift der Seite/Ansicht (Name der dargestellten Artikelgruppe)
   htmlProdukte += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\""+Tab_width+"\" bgcolor=\""+Tab_color_3+"\">";
   htmlProdukte += "  <tr><td id=\"header\" align=\"center\">"+eval("G"+wert_g+"_art")+"</td></tr>";

   // Anzahl der Artikel pro Seite/Ansicht berücksichtigen
   htmlProdukte += "  <tr><td align=\"right\">";
     // Allgemein findet eine Aufteilung der Artikel einer Artikelgruppe auf mehrere Seiten/Ansichten statt falls ...
     // die Anzahl der Artikel einer Artikelgruppe größer der darzustellenden Artikelmenge pro Seite ist
     // Es sind hier 3 Werte zu bestimmen:  zaehlerEnde, zurueckStart und weiterStart
   if (zaehlerEnde > artikelProSeite) {
        // zaehlerEnde ergibt sich aus zaehlerStart + (artikelProSeite-1)
      zaehlerEnde = zaehlerStart + artikelProSeite - 1;
        // falls die verbliebenen Artikel der Artikelgruppe keine komplette Seite mehr füllen, 
        // ergibt sich zaehlerEnde aus der Gesamtanzahl der Artikel der Gruppe (default)
      if (zaehlerEnde > eval("G"+wert_g+"_Aanz")) zaehlerEnde = eval("G"+wert_g+"_Aanz"); 

        // Es existiert eine vorherige Seite mit Artikeln zur Artikelgruppe falls
        // zaehlerStart größer 1 ist (Initialwert einer Artikelgruppen-Darstellung)
      if (zaehlerStart > 1) zurueckStart = zaehlerStart - artikelProSeite;

        // Ein "Weiter"-Link existiert falls ... 
        // der letzte Artikel der Artikelgruppe in der aktuellen Ansicht noch nicht gezeigt wird,
        // ergibt sich "weiterStart" (zaehlerStart der Folgeseite) aus dem "zaehlerEnde" der aktuellen + 1
      if (eval("G"+wert_g+"_Aanz") > zaehlerEnde) weiterStart = zaehlerEnde + 1;

        // Gibt es eine vorherige Ansicht/Seite
      if (zurueckStart != 0) {
         htmlProdukte += "<span onClick=\"zeigeProdukte("+wert_g+","+zurueckStart+")\" style=\"cursor:pointer;font-weight:bold\">zurück <<&nbsp;</span>";
      }
      if (zurueckStart != 0 || weiterStart != 0) {
         htmlProdukte += "<span>("+zaehlerStart+" bis "+zaehlerEnde+" von "+eval("G"+wert_g+"_Aanz")+")</span>";
      }
        // Gibt es eine nächste Ansicht/Seite
      if (weiterStart != 0) {
         htmlProdukte += "<span onClick=\"zeigeProdukte("+wert_g+","+weiterStart+")\" style=\"cursor:pointer;font-weight:bold\">&nbsp;>> weiter</span>";
      }
   }
   htmlProdukte += "&nbsp;</td></tr></table>";  // Die Tabelle schließen (Überschrift und evtl. weiter-/zurück-Links) 


   // Darstellung der Artikel generieren    
   for(var ai = zaehlerStart; ai <= zaehlerEnde; ai++) {
      htmlProdukte += "<hr width=\"70%\" size=\"2\" color=\"#ff9900\" align=\"center\">";
      htmlProdukte += "<form name=\"form_artikel_"+ai+"\">";
      htmlProdukte += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\""+Tab_width+"\" height=\""+Tab_height+"\" bgcolor=\""+Tab_color_1+"\">";
      htmlProdukte += "<tr>";
      htmlProdukte += "<td width=\"100%\" height=\"100%\" align=\"center\" valign=\"middle\">";
      htmlProdukte += " <table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" height=\"100%\" bgcolor=\""+Tab_color_2+"\">";
      htmlProdukte += "  <tr>";
      htmlProdukte += "   <td width=\"15%\" rowspan=\"3\" bgcolor=\""+Tab_color_4+"\" align=\"center\" valign=\"top\">";
      htmlProdukte += "    <p><img style=\"cursor:pointer;\" src=\""+eval("G"+wert_g+"_A"+ai+"_kbu")+"\" border=\"0\" alt=\""+eval("G"+wert_g+"_A"+ai+"_art")+"\" onClick=\"zeigeDetails("+wert_g+","+ai+")\"></p>";
      htmlProdukte += "   </td>";
      htmlProdukte += "   <td width=\"85%\" colspan=\"2\" bgcolor=\""+Tab_color_4+"\" align=\"left\" valign=\"top\">";
      htmlProdukte += "    <b><span id=\""+eval("G"+wert_g+"_A"+ai+"_num")+"\">-</span></b>";
      htmlProdukte += "   </td>";
      htmlProdukte += "  </tr>";
      htmlProdukte += "  <tr>";
      htmlProdukte += "   <td colspan=\"2\" bgcolor=\""+Tab_color_5+"\" valign=\"top\" align=\"left\">";
      htmlProdukte += "    <span>"+eval("G"+wert_g+"_A"+ai+"_bes")+"</span>";
      htmlProdukte += "    <br/><a href=\"javascript:zeigeDetails("+wert_g+","+ai+")\">mehr ...</a>";
      htmlProdukte += "   </td>";
      htmlProdukte += "  </tr>";
      htmlProdukte += "  <tr>";
      htmlProdukte += "   <td bgcolor=\""+Tab_color_6+"\" align=\"left\" valign=\"middle\">";
      if (eval("G"+wert_g+"_A"+ai+"_verfuegbar") == "ja") {
         htmlProdukte += "    Dieser Artikel ist <span style=\"color:#00ff00\">verfügbar</span>.";
      } else {
         htmlProdukte += "    Dieser Artikel ist leider <span style=\"color:#ff0000\">nicht verfügbar</span>.";
      }
      htmlProdukte += "   </td>";
      htmlProdukte += "   <td bgcolor=\""+Tab_color_6+"\" align=\"right\" valign=\"middle\">";
      htmlProdukte += "    Anzahl&nbsp;:&nbsp;&nbsp;<input type=\"text\" name=\"anzahl_artikel_"+ai+"\" onChange=\"anzahlCheck("+wert_g+","+ai+");\" size=\"1\" maxlength=\"2\" value=\"1\">";
      htmlProdukte += "    &nbsp;&nbsp;&nbsp;&nbsp;Preis&nbsp;:&nbsp;&nbsp;<input readonly type=\"text\" name=\"preis_artikel_"+ai+"\" value=\"0.00\" style=\"width:50px;\">&nbsp;&nbsp;&euro;";
      htmlProdukte += "    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
      if (isNaN(eval("G"+wert_g+"_A"+ai+"_pre")) == true) {    // Preis ist nicht numerisch (z.B. "auf Anfrage")
         htmlProdukte += "    <img src=\"img/bestellen-korb.gif\" style=\"cursor:pointer\" name=\"iwk_"+ai+"\" onClick=\"zeigeHinweis('Diesen Artikel nur auf Anfrage.')\">";         
      } else if (eval("G"+wert_g+"_A"+ai+"_verfuegbar") == "ja") {   // Artikel ist verfügbar
         htmlProdukte += "    <img src=\"img/bestellen-korb.gif\" style=\"cursor:pointer\" name=\"iwk_"+ai+"\" onClick=\"KorbBelegen("+wert_g+","+ai+")\">";
      } else {                              // Artikel ist nicht verfügbar
         htmlProdukte += "    <img src=\"img/bestellen-korb.gif\" style=\"cursor:pointer\" name=\"iwk_"+ai+"\" onClick=\"zeigeHinweis('Dieser Artikel ist leider nicht verfügbar.')\">";
      }
      htmlProdukte += "   </td>";
      htmlProdukte += "  </tr>";
      htmlProdukte += " </table>";
      htmlProdukte += "</td>";
      htmlProdukte += "</tr>";
      htmlProdukte += "</table>";
      htmlProdukte += "</form>";
   }

   document.getElementById("produkte").innerHTML = htmlProdukte;  // Produktdarstellung in DIV-Tag laden
         
   // Artikelnamen und Preise übernehmen
   for(var ai = zaehlerStart; ai <= zaehlerEnde; ai++) {  
      document.forms["form_artikel_"+ai].reset();
      document.getElementById(eval("G"+wert_g+"_A"+ai+"_num")).firstChild.data = eval("G"+wert_g+"_A"+ai+"_art");
      document.getElementsByName("preis_artikel_"+ai)[0].value = eval("G"+wert_g+"_A"+ai+"_pre");
   }
}

function zeigeWarenkorb() {
   var htmlWarenkorb = "";   // fuer HTML-Inhalte der Warenkorbdarstellung

   document.getElementById("warenkorb").innerHTML = "";  // Initialisierung der Warenkorbdarstellung

   htmlWarenkorb += "<br/><br/>";
   htmlWarenkorb += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"1\" width=\""+Tab_width+"\" bgcolor=\""+War_color_1+"\">";
   htmlWarenkorb += "  <tr>";
   htmlWarenkorb += "  <td width=\"100%\" align=\"center\" valign=\"middle\">";
   htmlWarenkorb += "  <table align=\"center\" border=\"0\" cellpadding=\"3\" cellspacing=\"1\" width=\"100%\" bgcolor=\""+War_color_2+"\">";
   htmlWarenkorb += "    <tr>";
   htmlWarenkorb += "      <td colspan=\"3\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_3+"\">";
   htmlWarenkorb += "        <p><a name=\"warenkorb\">WARENKORB</a></p>";
   htmlWarenkorb += "      </td>";
   htmlWarenkorb += "      <td colspan=\"2\" align=\"right\" valign=\"middle\" bgcolor=\""+War_color_3+"\">";
   htmlWarenkorb += "        <p><a href=\"#top\">Zu den Produktgruppen</a></p>";
   htmlWarenkorb += "      </td>";
   htmlWarenkorb += "    </tr>";
   htmlWarenkorb += "    <tr>";
   htmlWarenkorb += "    <td width=\"5%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_4+"\">";
   htmlWarenkorb += "    <p>Artikelnummer</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"55%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_4+"\">";
   htmlWarenkorb += "    <p>Artikel</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"10%\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_4+"\">";
   htmlWarenkorb += "    <p>Anzahl</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"20%\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_4+"\">";
   htmlWarenkorb += "    <p>Preis in &euro;</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"10%\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_4+"\">";
   htmlWarenkorb += "    <p>Mwst.</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    </tr>";
   for(var wi = 1; wi <= waranz; wi++) {         // Artikel ausgeben
      htmlWarenkorb += "    <tr id=\"wka_"+wi+"\" style=\"display:none;\">";
      htmlWarenkorb += "    <td width=\"5%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_5+"\">";
      htmlWarenkorb += "      <p id=\"wka_num_"+wi+"\">&nbsp;</p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    <td width=\"55%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_5+"\">";
      htmlWarenkorb += "      <p><a id=\"wka_artikel_"+wi+"\" href=\"#\">&nbsp;</a></p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    <td width=\"10%\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_5+"\">";
      htmlWarenkorb += "      <p id=\"wka_anzahl_"+wi+"\">&nbsp;<img style=\"cursor:pointer;\" src=\"img/del.png\" alt=\"click to delete\" onClick=\"KorbLeeren("+wi+");\" width=\"10\" height=\"10\" border=\"0\" hspace=\"10\"></p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    <td width=\"20%\" align=\"right\" valign=\"middle\" bgcolor=\""+War_color_5+"\">";
      htmlWarenkorb += "      <p id=\"wka_preis_"+wi+"\">0</p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    <td width=\"10%\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_5+"\">";
      htmlWarenkorb += "      <p id=\"wka_mwst_"+wi+"\">-<span> %</span></p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    </tr>";
   }
   htmlWarenkorb += "    <tr>";
   htmlWarenkorb += "    <td width=\"70%\" align=\"right\" valign=\"middle\" colspan=\"3\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p>gesamt Preis</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"20%\" align=\"right\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p id=\"wka_gp\">0.00</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"10%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p>&nbsp;</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    </tr>";
   htmlWarenkorb += "    <tr>";
   htmlWarenkorb += "    <td width=\"70%\" align=\"right\" valign=\"middle\" colspan=\"3\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p>Porto und Versand</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"20%\" align=\"right\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p id=\"wka_pv\">"+PouVe+"</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"10%\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p>"+eval("steuersatz_"+PVmws)+" %</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    </tr>";
   for(var si = 1; si <= steuersaetze; si++) {
      htmlWarenkorb += "    <tr>";
      htmlWarenkorb += "    <td width=\"70%\" align=\"right\" valign=\"middle\" colspan=\"3\" bgcolor=\""+War_color_6+"\">";
      htmlWarenkorb += "      <p>enthaltene Mwst. zu "+eval("steuersatz_"+si+"")+" %</p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    <td width=\"20%\" align=\"right\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
      htmlWarenkorb += "      <p id=\"wka_ems_"+si+"\">0.00</p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    <td width=\"10%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
      htmlWarenkorb += "      <p>&nbsp;</p>";
      htmlWarenkorb += "    </td>";
      htmlWarenkorb += "    </tr>";
   }
   htmlWarenkorb += "    <tr>";
   htmlWarenkorb += "    <td width=\"100%\" colspan=\"5\" align=\"center\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    </tr>";
   htmlWarenkorb += "    <tr>";
   htmlWarenkorb += "    <td width=\"70%\" align=\"right\" valign=\"middle\" colspan=\"3\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p>Rechnungsbetrag</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    <td width=\"20%\" align=\"right\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p id=\"wka_rb\">0.00</td>";
   htmlWarenkorb += "    <td width=\"10%\" align=\"left\" valign=\"middle\" bgcolor=\""+War_color_6+"\">";
   htmlWarenkorb += "      <p>&nbsp;</p>";
   htmlWarenkorb += "    </td>";
   htmlWarenkorb += "    </tr>";
   htmlWarenkorb += "  </table>";
   htmlWarenkorb += "</td></tr></table>";
   htmlWarenkorb += "<table align=\"center\" border=\"0\" cellpadding=\"5\" cellspacing=\"0\" width=\""+Tab_width+"\" bgcolor=\""+Tab_color_3+"\">";
   htmlWarenkorb += "  <tr>";
   htmlWarenkorb += "    <td class=\"klein\" align=\"left\">";
   htmlWarenkorb += "      <a href=\"javascript:zeigeAGB()\">AGB</a> | <a href=\"javascript:zeigeEMailProgs()\">Kompatibilität E-Mail-Programm</a>";
   htmlWarenkorb += "    </td><td align=\"right\">";
   htmlWarenkorb += "      <input type=\"button\" name=\"bestellen_n\" value=\"alles l&ouml;schen\" onClick=\"location.reload()\">";
   htmlWarenkorb += "      &nbsp;&nbsp;<input type=\"button\" name=\"bestellen\" value=\"bestellen\" onClick=\"zeigeBestellung1();\">";
   htmlWarenkorb += "  </td></tr>";
   htmlWarenkorb += "</table>";

   document.getElementById("warenkorb").innerHTML = htmlWarenkorb;  // Warenkorbdarstellung
}

// Parameter
// wert_g : interne Artikelgruppenkennung (1, 2, ...)
// wert_a : interne Artikelkennung (1, 2, ...)
function zeigeDetails(wert_g, wert_a) { 
   var htmlViewer = "";

   htmlViewer += "<table bgcolor=\""+War_color_1+"\" align=\"center\" width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"1\">";
   htmlViewer += "<tr><td>";
   htmlViewer += "   <table style=\"background-image:url(img/grey_eceadb.jpg)\" width=\"100%\" border=\"0\" cellpadding=\"5\" cellspacing=\"0\">";
   htmlViewer += "   <tr>";
   htmlViewer += "      <td class=\"klein\" colspan=\"3\" align=\"right\" bgcolor=\"#ff9900\">";
   htmlViewer += "         <span class=\"klein\" style=\"cursor:pointer\" onClick=\"javascript:viewerHide(100, 0);\">..:: Scrollen oder hier klicken zum AUSBLENDEN ::..</span>";
   htmlViewer += "      </td>";
   htmlViewer += "   </tr>";
   htmlViewer += "   <tr>";
   htmlViewer += "      <td widht=\"70%\"><b>"+eval("G"+wert_g+"_A"+wert_a+"_art")+"</b><br/>";
   htmlViewer +=        eval("G"+wert_g+"_A"+wert_a+"_bes")+"</td>";
   htmlViewer += "      <td widht=\"10%\">&nbsp;</td>";
   htmlViewer += "      <td width=\"20%\" rowspan=\"2\"><img src=\""+eval("G"+wert_g+"_A"+wert_a+"_gbu")+"\">&nbsp;</td>";
   htmlViewer += "   </tr>";
   htmlViewer += "   <tr>";
   htmlViewer += "      <td><br/>";
   htmlViewer +=         eval("G"+wert_g+"_A"+wert_a+"_det");
   htmlViewer += "      </td>";
   htmlViewer += "      <td>&nbsp;</td>";
   htmlViewer += "   </tr>";
   htmlViewer += "   </table>";
   htmlViewer += "</td></tr></table>";

   document.getElementById("viewer").innerHTML = htmlViewer;  // Detaildarstellung des Artikels

   // Viewer einblenden
   document.getElementById("viewer").style.visibility = "visible";  
   viewerShow(0, 100);
}


function zeigeAGB() {
   var htmlAGB = "";      // fuer die HTML-Inhalte 
   document.getElementById("produkte").innerHTML = "";  // Initialisierung

   // Die Überschrift
   htmlAGB += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\""+Tab_width+"\" bgcolor=\""+Tab_color_3+"\">";
   htmlAGB += "  <tr><td id=\"header\" align=\"center\">Allgemeine Nutzungs- und Geschäftsbedingungen</td></tr>";
   htmlAGB += "</table>";   

   htmlAGB += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\""+Tab_width+"\" height=\""+Tab_height+"\">";
   htmlAGB += "  <tr>";
   htmlAGB += "    <td align=\"left\" valign=\"top\">";
   htmlAGB += "      <br><br>Die folgenden Allgemeinen Geschäftsbedingungen gelten für die Nutzung des Internetshops des Magistrats der Kreisstadt Heppenheim, Großer Markt 1, 64646 Heppenheim, nachgehend Auftragnehmer genannt.";
   htmlAGB += "      <br><br><hr width=\"70%\" size=\"2\" color=\"#ff9900\" align=\"center\">";
   htmlAGB += "      <br><b>Vertragsabschluss</b>";
   htmlAGB += "      <br>Das Angebot zum Vertragsabschluss seitens des Kunden erfolgt durch die korrekte Eingabe und Absendung der Adresse sowie die korrekte Eingabe und Absendung aller notwendigen Daten zur Zahlungsabwicklung bzw. bei Überweisung durch den Eingang der Zahlung auf dem angegebenen Konto. Der Auftragnehmer nimmt das Vertragsangebot durch Übermittlung einer Bestätigungsmitteilung per E-Mail an.";
   htmlAGB += "      <br><br><b>Preise und Gebühren</b>";
   htmlAGB += "      <br>Der angebotene Preis für die Artikel ist inklusive der gesetzlichen Mehrwertsteuer. Zusätzlich fällt pro Bestellvorgang eine Versandgebühr an, deren Höhe der Kunde durch Auswahl der entsprechenden Zustelloption selbst festlegt. Der Auftragnehmer behält sich vor, bei offensichtlichen Preisirrtümern die Versandart und somit auch die Versandgebühren zu berichtigen und Fehlbeträge nachzufordern.";
   htmlAGB += "      <br><br><b>Versand und Gefahrenübergang</b>";
   htmlAGB += "      <br>Alle Gefahren gehen auf den Käufer über, sobald die Ware zwecks Versendung die Räume des Auftragnehmer verlassen hat. Die Lieferung der bestellten Artikel erfolgt auf Kosten und Risiko des Bestellers. Der Zeitpunkt der Lieferung ist abhängig vom Zahlungseingang.";
   htmlAGB += "      <br><br><b>Zahlung</b>";
   htmlAGB += "      <br>Der Gesamtpreis der Bestellung inklusive aller Gebühren ist nach Vertragsabschluss (Bestätigungsmitteilung per E-Mail) unverzüglich zu überweisen. Die Ware bleibt bis zur vollständigen Bezahlung Eigentum des Auftragnehmer. Sollte eine Zahlung rückbelastet werden, hat der Auftragnehmer Anspruch auf sofortige, kostenfreie Rücksendung der bestellten Artikel.";
   htmlAGB += "      <br><br><b>Datensicherheit</b>";
   htmlAGB += "      <br>Alle vom Kunden eingegebenen Daten (Adressdaten, Kreditkartendaten, Kontoinformationen, etc.) werden vertraulich behandelt. Daten werden nicht an Dritte weitergegeben, sofern die Daten nicht zur Auftragserfüllung seitens der Vertragspartner benötigt werden. Personalisierte Daten werden nur bei ausdrücklicher Zustimmung des Kunden aufgezeichnet und gespeichert.";
   htmlAGB += "      <br><br><b>Rückgaben</b>";
   htmlAGB += "      <br>Eine Rückgabe der Artikel ist nur bei Beschädigung oder Falschlieferung möglich. In diesen Fällen muss der Kunde unverzüglich Kontakt mit dem Auftragnehmer aufnehmen. Bei Verlust der Artikel ist keine Rückerstattung möglich.";
   htmlAGB += "      <br><br><b>Gewährleistung</b>";
   htmlAGB += "      <br>Der Auftragnehmer übernimmt keine Gewähr für die Richtigkeit, Vollständigkeit oder Aktualität der angebotenen Informationen im Internetangebot. Der Kunde ist verpflichtet, unverzüglich nach Lieferung der Artikel diese auf Richtigkeit und Vollständigkeit (insbesondere Farbe, Größe, Preis und Anzahl) zu überprüfen und Reklamationen innerhalb von 3 Arbeitstagen schriftlich per E-Mail mitzuteilen.";
   htmlAGB += "      <br><br><b>Schlussbestimmungen</b>";
   htmlAGB += "      <br>Es gilt ausschließlich das Recht der Bundesrepublik Deutschland. Die Geltung des Übereinkommens der Vereinten Nationen über Verträge über den internationalen Warenkauf vom 11. April 1980 (CISG) ist ausgeschlossen. Erfüllungsort für Lieferung von Waren und für die Zahlung ist der Sitz Auftragnehmers. Gerichtsstand ist ausschließlich der Sitz des Auftragnehmers, sofern der Kunde Vollkaufmann oder eine juristische Person des öffentlichen Rechts ist. Sollten Teile dieser Geschäftsbedingungen unwirksam sein, so wird die Wirksamkeit des Vertrages im übrigen nicht berührt.";
   htmlAGB += "    </td>";
   htmlAGB += "  </tr>";
   htmlAGB += "</table>";
   
   document.getElementById("produkte").innerHTML = htmlAGB;  // AGBs in DIV-Tag laden

   location.href="#top";
}


function zeigeEMailProgs() {
   var htmlEMailProgs = "";      // fuer die HTML-Inhalte 
   document.getElementById("produkte").innerHTML = "";  // Initialisierung

   // Die Überschrift
   htmlEMailProgs += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\""+Tab_width+"\" bgcolor=\""+Tab_color_3+"\">";
   htmlEMailProgs += "  <tr><td id=\"header\" align=\"center\">Kompatibilität Browser/E-Mail-Programme</td></tr>";
   htmlEMailProgs += "</table>";   

   htmlEMailProgs += "<table align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\""+Tab_width+"\" height=\""+Tab_height+"\">";
   htmlEMailProgs += "  <tr>";
   htmlEMailProgs += "    <td width=\"7%\">&nbsp;<br><br></td>";
   htmlEMailProgs += "    <td width=\"12%\">&nbsp;</td>";
   htmlEMailProgs += "    <td width=\"27%\">&nbsp;</td>";
   htmlEMailProgs += "    <td width=\"27%\">&nbsp;</td>";
   htmlEMailProgs += "    <td width=\"27%\">&nbsp;</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr>";
   htmlEMailProgs += "    <td align=\"left\" valign=\"top\" style=\"background-color:#cccccc\"><br><b>Browser</b></td>";
   htmlEMailProgs += "    <td align=\"left\" valign=\"top\" style=\"background-color:#cccccc\"><b>E-Mail-Programm</b></td>";
   htmlEMailProgs += "    <td align=\"center\">Mozilla Thunderbird<br>2.0.0.9</td>";
   htmlEMailProgs += "    <td align=\"center\">Outlook Express<br>6.0</td>";
   htmlEMailProgs += "    <td align=\"center\">MS Outlook<br>97 (8.04.5619)</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr>";
   htmlEMailProgs += "    <td colspan=\"5\" align=\"left\">&nbsp;<br></td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr>";
   htmlEMailProgs += "    <td colspan=\"2\" align=\"left\">Internet Explorer 6.0</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">-</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr style=\"background-color:#ffcc99\">";
   htmlEMailProgs += "    <td colspan=\"2\" align=\"left\">Firefox 2.0.0.11</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr>";
   htmlEMailProgs += "    <td colspan=\"2\" align=\"left\">Netscape 9.0.0.5</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">ok (keine Sonderzeichen)</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr style=\"background-color:#ffcc99\">";
   htmlEMailProgs += "    <td colspan=\"2\" align=\"left\">Opera 9.25</td>";
   htmlEMailProgs += "    <td align=\"center\">-</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">-</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr>";
   htmlEMailProgs += "    <td colspan=\"2\" align=\"left\">Safari 3.0.4</td>";
   htmlEMailProgs += "    <td align=\"center\">-</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "    <td align=\"center\">ok</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr style=\"background-color:#ffcc99\">";
   htmlEMailProgs += "    <td colspan=\"2\" align=\"left\">Konqueror</td>";
   htmlEMailProgs += "    <td align=\"center\"></td>";
   htmlEMailProgs += "    <td align=\"center\">n.a.</td>";
   htmlEMailProgs += "    <td align=\"center\">n.a.</td>";
   htmlEMailProgs += "  </tr>";
   htmlEMailProgs += "  <tr><td colspan=\"6\">&nbsp;<br><br></td></tr>";   
   htmlEMailProgs += "</table>";
   
   document.getElementById("produkte").innerHTML = htmlEMailProgs;  // Tabelle in DIV-Tag laden

   location.href="#top";
}


function zeigeHinweis(msg) {
   var htmlViewer = "";

   htmlViewer += "<table bgcolor=\""+War_color_1+"\" align=\"center\" width=\"100%\" border=\"0\" cellpadding=\"0\" cellspacing=\"1\">";
   htmlViewer += "<tr><td>";
   htmlViewer += "   <table style=\"background-image:url(img/grey_eceadb.jpg)\" width=\"100%\" border=\"0\" cellpadding=\"5\" cellspacing=\"0\">";
   htmlViewer += "   <tr>";
   htmlViewer += "      <td class=\"klein\" colspan=\"3\" align=\"right\" bgcolor=\"#ff9900\">";
   htmlViewer += "         <span class=\"klein\" style=\"cursor:pointer\" onClick=\"javascript:viewerHide(100, 0);\">..:: Scrollen oder hier klicken zum AUSBLENDEN ::..</span>";
   htmlViewer += "      </td>";
   htmlViewer += "   </tr>";
   htmlViewer += "   <tr>";
   htmlViewer += "      <td width=\"100\" align=\"right\"><img src=\"img/meldung.gif\"></td>";
   htmlViewer += "      <td width=\"5\">&nbsp;</td>";
   htmlViewer += "      <td width=\"*%\">"+msg+"</td>";
   htmlViewer += "   </tr>";
   htmlViewer += "   </table>";
   htmlViewer += "</td></tr></table>";

   document.getElementById("viewer").innerHTML = htmlViewer;  // Detaildarstellung des Artikels

   // Viewer einblenden
   document.getElementById("viewer").style.visibility = "visible";  
   viewerShow(0, 100);
}

// Parameter
// i   : Startwert der rekursiven Aufrufe 
// end : Zu erreichender Abbruchwert der Rekursion
function viewerShow(i, end) {
   if (i > end) return;

   var viewerStyle = document.getElementById("viewer").style;

   if (i == 0) viewerStyle.top = document.body.scrollTop + 20;;

   viewerStyle.filter       = "alpha(opacity:"+i+")";
   viewerStyle.KHTMLOpacity = i / 100;
   viewerStyle.MozOpacity   = i / 100;
   viewerStyle.opacity      = i / 100;
   window.setTimeout("viewerShow("+(i+10)+","+end+")", 0);
}

// Parameter
// i   : Startwert der rekursiven Aufrufe 
// end : Zu erreichender Abbruchwert der Rekursion
function viewerHide(i, end) {
   var viewerStyle = document.getElementById("viewer").style;

   if (i < end) {
      viewerStyle.visibility = "hidden";
      document.getElementById("viewer").innerHTML = "";  // Viewer-Inhalt reinitialisieren
      return;
   }
   viewerStyle.filter       = "alpha(opacity:"+i+")";
   viewerStyle.KHTMLOpacity = i / 100;
   viewerStyle.MozOpacity   = i / 100;
   viewerStyle.opacity      = i / 100;
   window.setTimeout("viewerHide("+(i-10)+","+end+")", 0);
}

function viewerMove() {
   var viewerStyle = document.getElementById("viewer").style;
   
   if(viewerStyle.visibility == "visible") { 
      viewerStyle.visibility = "hidden";
      return;
   }
   viewerStyle.top = document.body.scrollTop + 20;
}

// Parameter
// wert_g : interne Artikelgruppenkennung (1, 2, ...)
// wert_a : interne Artikelkennung (1, 2, ...)
function anzahlCheck(wert_g, wert_a) {
   var anzahlArtikel = document.getElementsByName("anzahl_artikel_"+wert_a)[0].value;
   if (anzahlArtikel >= 1 && anzahlArtikel <= eval(waranz)) {
      ArtikelAnzahl(wert_g, wert_a, anzahlArtikel);    
      anzahl_ok = true;
      return;
   }

   anzahl_ok = false;
   document.getElementsByName("anzahl_artikel_"+wert_a)[0].value = 1;
   document.getElementsByName("preis_artikel_"+wert_a)[0].value = eval("G"+wert_g+"_A"+wert_a+"_pre");

   zeigeHinweis("<b>Anzahl:</b> Gültige Werte sind 1 bis "+waranz+".");
} 
