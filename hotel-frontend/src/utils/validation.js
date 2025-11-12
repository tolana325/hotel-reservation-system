export const isValidEmail = (email) => {
    return /^\S+@\S+\.\S+$/.test(email);
};

export const isValidDate = (date) => {
    return /^\d{2}-\d{2}-\d{4}$/.test(date);
};

export const isValidNights = (nights) => {
    return Number.isInteger(Number(nights)) && Number(nights) > 0;
};

export const isValidRoomType = (roomTypeId) => {
    return !!roomTypeId;
};

export const isValidName = (name) => {
    return name.trim().length >= 3;
};

export const isValidRate = (rate) => {
    return Number(rate) > 0;
};
