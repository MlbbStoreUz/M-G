document.addEventListener('DOMContentLoaded', () => {
    const gatefold = document.getElementById('gatefold');
    const gates = document.querySelectorAll('.gate');

    let isOpen = false;

    const toggleInvitation = () => {
        isOpen = !isOpen;
        if (isOpen) {
            gatefold.classList.add('open');
        } else {
            gatefold.classList.remove('open');
        }
    };

    const invitationCard = document.getElementById('invitationCard');
    const sealHalves = document.querySelectorAll('.wax-seal-half');

    // Open: ONLY when clicking the seal
    sealHalves.forEach(half => {
        half.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!isOpen) {
                isOpen = true;
                gatefold.classList.add('open');
            }
        });
    });

    // Flip: When clicking the card itself
    invitationCard.addEventListener('click', (e) => {
        e.stopPropagation();
        invitationCard.classList.toggle('flipped');
    });

    // Close: ONLY when clicking the gates (usually their inner side when open)
    gates.forEach(gate => {
        gate.addEventListener('click', () => {
            if (isOpen) {
                isOpen = false;
                gatefold.classList.remove('open');
                // Reset card flip state when closing
                invitationCard.classList.remove('flipped');
            }
        });
    });
});
