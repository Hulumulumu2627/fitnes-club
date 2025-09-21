function showMoreInfo(trainerId) {
    const infoDiv = document.getElementById(trainerId);
    
    if (infoDiv.style.display === "none" || infoDiv.style.display === "") {
        infoDiv.style.display = "block"; // Показываем дополнительную информацию
    } else {
        infoDiv.style.display = "none"; // Скрываем дополнительную информацию
    }
}
