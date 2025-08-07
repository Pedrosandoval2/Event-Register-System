import { QrCodesService } from './qr-codes.service';
export declare class QrCodesController {
    private readonly qrCodeService;
    constructor(qrCodeService: QrCodesService);
    generateQrCode(data: string): Promise<{
        QrGenerated: string;
    }>;
}
