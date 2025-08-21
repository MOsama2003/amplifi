export const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

export const scrollToNextPost = (currentPostElement) => {
    if (currentPostElement) {
        const nextPostElement = currentPostElement.nextElementSibling;
        if (nextPostElement) {
            nextPostElement.scrollIntoView({ behavior: "smooth" });
        }
    }
};