/*! Listing Grabber for Amazon | Copyright (c) 2026 BigDreamGood | MIT License (see LICENSE)
 *  Third-party: mux.js 7.1.0 (Apache-2.0), see vendor/LICENSE-mux.js.txt */
window.addEventListener("message",function(e){var d=e.data;if(!d||d.__avgProbe!==true)return;try{chrome.runtime.sendMessage({type:"probe",data:d.data})}catch(err){}},false);