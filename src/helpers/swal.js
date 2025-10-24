import Swal from "sweetalert2";


export function commonAlert({ title = "Something's wrong", icon = "error", text = "" }) {
    return Swal.fire({
        title,
        icon,
        text
    })
}