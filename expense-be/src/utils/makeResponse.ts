export function makeResponse(success: boolean, msg: string, data: any) {
    return {
        success,
        message: msg,
        data
    }
}