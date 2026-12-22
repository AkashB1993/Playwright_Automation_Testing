export function generateCustomer() {
    const id = Date.now();
    return { firstName: `Test${id}`, lastName: "User", postalCode: "12345" };
}
