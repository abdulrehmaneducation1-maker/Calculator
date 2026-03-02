  function append(value) {
        document.getElementById("display").value += value;
    }

    function clearDisplay() {
        document.getElementById("display").value = "";
    }

    function calculate() {
        try {
            document.getElementById("display").value =
                eval(document.getElementById("display").value);
        } catch {
            document.getElementById("display").value = "Error";
        }
    }

    function squareRoot() {
        let value = document.getElementById("display").value;
        document.getElementById("display").value = Math.sqrt(value);
    }

    function square() {
        let value = document.getElementById("display").value;
        document.getElementById("display").value = value * value;
    }

    function percentage() {
        let value = document.getElementById("display").value;
        document.getElementById("display").value = value / 100;
    }function deleteOne() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}