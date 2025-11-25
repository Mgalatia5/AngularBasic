import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class ButtonModal {
  createButton(buttonLocation?: string, targetModal?:string) {
    let modal = document.getElementById(`${buttonLocation}`);

    let btn = document.createElement('button');
    btn.setAttribute('type', 'button');
    btn.style.display = 'none';
    btn.setAttribute('data-bs-dismiss', 'modal');
    btn.setAttribute('data-bs-toggle', 'modal');
    btn.setAttribute('data-bs-target', `#${targetModal}`);
    modal?.appendChild(btn);
    btn.click();
  }

 closeButton(targetModal?: string) {
    const modal = document.getElementById(`${targetModal}`);
    // Find the built-in Bootstrap close button
    const closeBtn = modal?.querySelector('[data-bs-dismiss="modal"]') as HTMLElement;
    if (closeBtn) {
      closeBtn.click();
    }
  }
}
