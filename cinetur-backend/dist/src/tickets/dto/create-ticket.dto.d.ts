export declare class SnackItemDto {
    snackId: string;
    quantity: number;
}
export declare class CreateTicketDto {
    sessionId: string;
    seatIds: string[];
    snacks?: SnackItemDto[];
}
