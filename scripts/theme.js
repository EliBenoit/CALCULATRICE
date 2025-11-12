function setMode(mode){
    const previousMode = document.body.classList;
    document.body.classList.remove(previousMode[0]);
    document.body.classList.add(`${mode}-mode`);
}