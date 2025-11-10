import { connect } from "node:http2";
import prisma from "../PrismaClient/prisma.client";
import { makeResponse } from "../utils/makeResponse";

export async function addBanksService(payload: any) {
    const { name, amount } = payload.body;
    const user_id = payload.user.id;

    console.log("User ID in service:", user_id, "Name:", name, "Amount:", amount);

    try {
        const bank = await prisma.banks.create({
            data: {
                name,
                opening_balance: Number(amount),
                users: {
                    connect: {
                        id: user_id
                    }
                }
            }
        })
        await prisma.transactions.create({
            data:{
                amount: Number(amount),
                type: "credit",
                bank: {
                    connect: {
                        id: bank.id
                    }
                },
                users: {
                    connect:{
                        id: user_id
                    }
                }
            }
        })
        return makeResponse(true, "Bank added successfully", bank);
    } catch (error) {
        console.error("Error adding bank:", error);
        return makeResponse(false, "Error adding bank", []);
    }
}

export async function getBanksService(payload: any) {
    const user_id = payload.user.id;
    try {
        const banks = await prisma.banks.findMany({
            where: {
                user_id: user_id
            }
        });
        return makeResponse(true, "Banks retrieved successfully", banks);
    } catch (error) {
        return makeResponse(false, "Error retrieving banks", []);
    }
}

export async function updateBankService(payload: any){
    const bankId = Number(payload.params.id)

    try {
        const updatedBank = await prisma.banks.update({ 
            where:{
                id: bankId,
                user_id: payload.user.id
            },
            data: payload.body
        })
        return makeResponse(true, "Bank Updated Successfully", updatedBank)
    } catch (error) {
        return makeResponse(false, "Failed to update Bank", [])
    }   
}