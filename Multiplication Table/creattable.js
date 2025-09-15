    function checkInput(inputId, errorId){
        const input = document.getElementById(inputId);
        const errorSpan = document.getElementById(errorId);
      input.value = input.value.replace(/[^0-9]/g, '');
      input.value = input.value.replace(/^0+/, '');

      if (input.value === "" ||parseInt(input.value)<=0){
        errorSpan.textContent =" enter a number greater than 0";
      }else{
        errorSpan.textContent="";
           }
    }
    function generateTable(){
      const rows = parseInt(document.getElementById("Rows").value);
      const cols = parseInt(document.getElementById("Columns").value);
      const tablecontainer = document.getElementById("tablecontainer");
       tablecontainer.innerHTML = "";
      const table = document.createElement("table")

    
      for (let i = 1; i <=rows; i++){
        const row = table.insertRow();
        for (let j = 1; j <=cols; j++){
          const cell=row.insertCell(); 
          cell.textContent=`${j} x ${i} = ${i*j}`;
        }
      }
      tablecontainer.appendChild(table);
    }
