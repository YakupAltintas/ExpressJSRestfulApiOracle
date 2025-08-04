const getConnection = require('../database/oracledb.js')

const getStockData = async (req, res) => {
    try {
        const connection = await getConnection();
        const result = await connection.execute(
            `SELECT DISTINCT SRD.ID,
                    MPR.NAME AS "AD",
                    MPR.SURNAME AS "SOYAD" ,
                    SRD.SR_ID AS "DOKUMAN",
                    MPR.IDENTITY_NO AS "BENZERSIZ NUMARA",
                    M.NAME AS "ILAC ADI",
                    SRUD.APP_DATE AS "TARIH",
                    PT.PROT_ID AS "PROTOCOL",
                    GET_PATIENT_DISEASE(PT.ID, 1) AS "HASTA",
                    GET_DEPT_NAME(PT.DEPT_ID) AS "DEPARTMAN"
               FROM STOCK_REQUEST_DETAIL SRD
               JOIN MATERIALS M ON M.ID = SRD.M_ID
               JOIN STOCK_REQUESTS SR ON SR.ID = SRD.SR_ID
               JOIN PATIENT_TRANSACTIONS PT ON PT.ID = SR.PT_ID
               JOIN MASTER_PATIENT_RECORDS MPR ON MPR.UPN = PT.UPN
               JOIN STOCK_REQUEST_USAGE_DETAIL SRUD ON SRUD.SRD_ID = SRD.ID
              `,
            [],
        );
        res.status(200).json({
            status: "OK",
            columns: result.metaData.map(col => col.name),
            body: result.rows,
        });
        await connection.close();
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Veri alınamadı', error: err.message });
    }
};

module.exports = { getStockData };