import React, { useState, useEffect } from "react";

interface NoteData {
  date: string;
  video: string;
  slidesUrl?: string;
  notesUrl?: string;
}

const notesData: NoteData[] = [
{
    date: "12/4: Revisiting Analysis",
    slidesUrl:
      "https://drive.google.com/file/d/1KIwQTADpQbOBNF5fIoDPjuXIXeBoF1GC/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/12nAbIDJHVEsfdNwPg4C-uUYIYF0ozneJ/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=9776e9f3-ff78-4bd5-ba61-b516013abc4e"
},
{
    date: "12/2: Alpha-Beta Pruning",
    slidesUrl:
      "https://drive.google.com/file/d/1swFKfOQCniBSvxaPUNKT7hmrp1HF6-14/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1dxQxSoZ-RRwNEamnEL6Ab6cBCRuH6xWa/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=8a154a63-839c-4fe6-a659-b5140139381a"
},
{
    date: "11/30: BNB & Fractional Knapsack",
    slidesUrl:
      "https://drive.google.com/file/d/1TS0RdOaQIbpjenPQeYrffzH63Cb2bFbB/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1N0PRfIzjKgbucObMIymjWK8hjz5Kb6WH/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=7cf0ddcc-a831-4bad-a160-b5120139b23a"
},
{
    date: "11/23: Game-Tree Search",
    slidesUrl:
      "https://drive.google.com/file/d/1J7dJrfbDlipUxZpAbzS0YjFYRSKA8sOt/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1Q6ArHHMaI80Qme-H10CiMr_1FboRxfQn/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=a0deca19-fdb8-4a72-9c5c-b50b013925e1"
},
{
    date: "11/20: Introduction to Game",
    slidesUrl:
      "https://drive.google.com/file/d/1HLmCKqePHY5rGjk6XI_5--wMl_EQ6cHN/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1-xs0D39pwpQi1lcDobcBznlj7CULom8v/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=65d1a140-8957-4602-912b-b50801473b29"
},
{
    date: "11/18: Knapsack",
    slidesUrl:
      "https://drive.google.com/file/d/1C9bol9_P30rJ2RXddNRxUH3B4kOsMZV-/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1C_42Ik6O7kZfCLstLL3HgHlKQtCfJS4n/view?usp=drive_link",
    video:
      ""
},
{
    date: "11/16: TNF and Tree Search",
    slidesUrl:
      "https://drive.google.com/file/d/1oDp9JL_9PloqsEie9WDZE5OqH43xaP_2/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1kIAGL974gkDyqi8k-sxXJ_g2Y21liIx0/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=d8ebd13e-fab0-477b-8cd6-b5040139d1fc"
},
{
    date: "11/13: Merge Sort and BSTs",
    slidesUrl:
      "https://drive.google.com/file/d/1jzBiU5gI9keO6bHuO0Yv4zT0ymFtHZMD/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/14OYQQi7Ha0y0Bvmp-puSbL0BDRVqUMsS/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=6cb9e9f2-f3be-4257-9a3f-b50101393c36"
},
{
    date: "11/11: Sorting with Insertion",
    slidesUrl:
      "https://drive.google.com/file/d/144C7RVxqoRFvt2iEfQjZ40QRLDzQvqpD/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1iWyNyyy2o13wr0AzX7suXXJ_LtZJm4M5/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=5bd07e47-a133-4e2d-aae5-b4ff0139ad95"
},
{
    date: "11/9: Comparison & Sorting",
    slidesUrl:
      "https://drive.google.com/file/d/1xkT632VyOBdeqRE7a-FuW9kzN1_mFvfo/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1Ow-xbSPTcku1BgVUCU1MNknUhN5gUnAD/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=e17616a4-8eda-4b7c-9100-b4fd01392b3c"
},
{
    date: "11/6: Type Annotations & Modules",
    slidesUrl:
      "https://drive.google.com/file/d/1DEgr0iH-YGLvuMN4ncSsABc2jxVmklWv/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1swLC295QNPfXxbsCO8gaUn_AXv3NNRCu/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=66de6748-f017-4cc0-baf9-b4fa01394c2a"
},
{
    date: "11/4: Writing a Transducer",
    slidesUrl:
      "https://drive.google.com/file/d/1aCYgwIAUFR_Ia4kO1NdxxoPC4CXM1tHO/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1LyGLj1wsvDLorpnWkXOODH5bXPu0keJM/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=8ec0960a-4fcf-455c-9cc2-b4f801393359"
},
{
    date: "11/2: Finite-State Machines",
    slidesUrl:
      "https://drive.google.com/file/d/1bvHOohPoh0Bv-a4QRWMjPDZuujgwPb-w/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/19D1-v3pz9TSfjNOGbf5pH70BxkyRsyAr/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=a0361f32-ff4a-42c4-9ab6-b4f7010c4db2"
},
{
    date: "10/30: Trees and Output Work",
    slidesUrl:
      "https://drive.google.com/file/d/14m0fGjTJpmXoPfvfoO1r_GiO3EuWPLEs/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1jOj_epbXq0COo81-WwG-_VclMeaOjykX/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=2fc6414f-e587-4503-9aaa-b4f301290f5f"
},
{
    date: "10/28: Output Work & Let",
    slidesUrl:
      "https://drive.google.com/file/d/1fBzDLC6cAOtjulbHGgt17foS_5n-W8LG/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1E5AORD7RLQ7Sbj0IGqTBfQvmWriLxydP/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=4a8ff8b9-7ebe-47d0-b717-b4f10129690f"
},
{
    date: "10/26: Currying & Output Work",
    slidesUrl:
      "https://drive.google.com/file/d/1nGvRd7icwFp2-LGXwnVEbIlgytxcogru/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/10vecdzCF9OROjNswgkAm1zdVZUQa4Rrd/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=4239572d-7374-45c3-9835-b4ef0128d9b6"
},
{
    date: "10/23: Anonymous Procs & Currying",
    slidesUrl:
      "https://drive.google.com/file/d/1HaHeETgkBbr3lvPS7zKWXlf5-DakfTnH/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/10VQKfeTbGOtT1SFXgCXVVFRzcgn1xDI7/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=2b2e622d-8eca-4569-9c72-b4ec0128bf06"
},
{
    date: "10/21: Variant Types",
    slidesUrl:
      "https://drive.google.com/file/d/1VO4xvz2OW1Mr9I5yrOc80x4VzsZAjK2k/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/17A_jiUlh9RClf9PJW-xi4F4Mnt0sB1_M/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=3dcff677-9f33-49fe-87be-b4ea0128a927"
},
{
    date: "10/19: Pattern Matching",
    slidesUrl:
      "https://drive.google.com/file/d/1g1mnTbJ0nq808YecaV73LAv1SoqQllo0/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1YvXOe0-CdWhubtzMwxL7DrHdGkq_tOj1/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=9a9389fd-2f35-4fd0-a9f8-b4e900cb5039"
},
{
    date: "10/16: Introduction to OCaml!",
    slidesUrl:
      "https://drive.google.com/file/d/1-882N27FCdBCTDBQ24GNKlT2GOpT2EVp/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1_rtpXrRiKvyLzFhfZ3A_E_zM4MDqfWXN/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=ab218a5b-12f6-4232-8b3c-b4e50129074e"
},
{
    date: "10/14: Analysis and Lists in Memory",
    slidesUrl:
      "https://drive.google.com/file/d/1aEeJUmh85jyDdtA_FBBPoRv9VZrnfEuo/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1GS8F6h3bBzJ4a96mjJ38QmLb_q1XcSFM/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=c75f39a6-3496-4a03-bbc8-b4e30128b298"
},
{
    date: "10/9: Trees and Evaluation",
    slidesUrl:
      "https://drive.google.com/file/d/1qkPg7e_lCFVTw22sm1lxHXyA8DSTHP90/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1r35LvCS2ccx79-dTNQ9DtpLMl4o59grw/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=800c395c-1966-4390-86a5-b4de01287b5b"
},
{
    date: "10/7: Big-O and Sorting",
    slidesUrl:
      "https://drive.google.com/file/d/1C3t4ZDfK7TqFGr0x5_cysWpPW-viuqM7/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1_hmbHAVcFHh1L0__PXYHHGyjRYMW86im/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=40046110-3d1a-4801-98a0-b4dc0128d7a7"
},
{
    date: "10/5: Higher-Order Procedures",
    slidesUrl:
      "https://drive.google.com/file/d/1plVsmH5DUAKn0ofAiZKT6VML5YiuNfHv/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1HJ9gqlZHAczcVEqqm40H8-AA9QGB08rz/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=d56133fc-cd93-45b1-a1e5-b4da0128aefa"
},
{
    date: "10/2: Recursion Analysis",
    slidesUrl:
      "https://drive.google.com/file/d/1gMDzrkqY0Y-dCTEwo9znUy7-ZRJwPNLn/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1Y6mJWF8G1_hXGIlXQRgUbKHPIltHHAaX/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=abd6a7c6-98b2-4c98-9685-b4d70128de63"
},
{
    date: "9/30: Computational Problems",
    slidesUrl:
      "https://drive.google.com/file/d/1XHBTfNb4liinTjcc33wleocitwYB4t1e/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1YElwIiGTPfT5BC32kUqcHaIBMuBXSUiU/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=c06ea5e0-8953-4a66-8b05-b4d50128b076"
},
{
    date: "9/28: Binary and Recursion Practice",
    slidesUrl:
      "https://drive.google.com/file/d/1fCo88TT5SG76PhDbblkkO01uug4kXpE1/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1qOMr63wJJqk6W-LxyjvIS5eIGgBl-G7-/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=e0376170-d858-44b3-87a6-b4d30128d85e"
},
{
    date: "9/25: More Recursion and Binary",
    slidesUrl:
      "https://drive.google.com/file/d/1HkEojADJKPmmmqYCdT4zAwihjkvng3an/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1pW-Cc7CsAKnjiDpCLfgqiAnxSbWr66ur/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=44cdb4d8-e818-4a67-9862-b4d00137c886"
},
{
    date: "9/23: Shadowing and Recursion",
    slidesUrl:
      "https://drive.google.com/file/d/1qzRrLj1LiBkeCU2SyQey5uGowSSLnI6x/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1yB9ePVnyukoDIG_SHhOmTNsVaE9A3MRr/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=1b91cec4-51c5-4870-ba1a-b4ce0128ab7a"
  },
{
    date: "9/21: Special Forms",
    slidesUrl:
      "https://drive.google.com/file/d/1SoqlXXjWD-edYkh2pXSNmMwnkqeFQdy0/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/13vgIrMvp7x_N1fG-M37jSZB_XI0US27c/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=3a2e974c-a3c5-46f0-a36e-b4cc012852f7"
  },
{
    date: "9/18: Procedure-valued Expressions",
    slidesUrl:
      "https://drive.google.com/file/d/1HUoW5oddlWGLpBOgjjCx3s752yDfbpPa/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/11yMuBR0GDnqc5NEMfAtZT3TesllnoAlq/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=b8a77dbf-b633-4e7a-aad3-b4c90129acb0"
  },
  {
    date: "9/16: Lists and Bindings",
    slidesUrl:
      "https://drive.google.com/file/d/12ByXY3NtnvjTx_A_EvarR8qOyBjJ_8QX/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1pBnyAiFhFWzeo8pd7klUvVan4COIFvOe/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=491626a5-2083-4ad8-a823-b4c7012a45f6"
  },
  {
    date: "9/14: Algorithmics and Evaluation",
    slidesUrl:
      "https://drive.google.com/file/d/1hh7CaV_jBMQ0436LFstm3qC_VDVdZPZx/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1HnXq-Dk6QBJ4q2k0_TS65ARb4XKY-gyY/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=8b043295-8442-4304-ab84-b4c5012898d2"
  },
  {
    date: "9/11: Data and Evaluations",
    slidesUrl:
      "https://drive.google.com/file/d/1gZqKAdo3BQavpJ0oCQeBNfw15GVM2dgL/view?usp=drive_link",
    notesUrl: 
      "https://drive.google.com/file/d/1EkZrVBZ7_yRse5l4hLYWyvuZJXZf2sbF/view?usp=drive_link",
    video:
      "",
  },
  {
    date: "9/9: Welcome",
    slidesUrl:
      "https://drive.google.com/file/d/1tR2UJiQfKXZS5zhn2wbHqDxwbs0Nxf3E/view?usp=sharing",
    notesUrl: 
      "https://drive.google.com/file/d/1vihlqGMIW7p7-UM8JEw9qE6pHe0M7NTp/view?usp=drive_link",
    video:
      "https://brown.hosted.panopto.com/Panopto/Pages/Viewer.aspx?id=a713b19a-a77e-474f-97db-b4c00128b4ff",
  },
];

const NotesTable: React.FC<{ notes: NoteData[] }> = ({ notes }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Class</th>
          <th>Notes</th>
          <th>Slides</th>
          <th>Video</th>
        </tr>
      </thead>
      <tbody>
        {notes.map((note, index) => (
          <tr key={index}>
            <td>{note.date}</td>
            <td>
              {note.notesUrl && (
                <a href={note.notesUrl} target="_blank">
                  Notes
                </a>
              )}
            </td>
            <td>
              {note.slidesUrl && (
                <a href={note.slidesUrl} target="_blank">
                  Slides
                </a>
              )}
            </td>
            <td>
              {note.video ? (
                <a href={note.video} target="_blank">
                  Video
                </a>
              ) : (
                <span className="unavailable">Unavailable</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const NotesPage: React.FC = () => {
  const recentNotes = notesData.slice(-3).reverse();
  const upcomingClasses = [{ date: "9/6: TBA!" }];

  return (
    <>
      <div className="page-content">
        <h1>Classes</h1>
        <p>
          The typed notes are adapted from past years and might not 100% match
          what was said in lecture.
        </p>
        <NotesTable notes={notesData} />
      </div>
    </>
  );
};

export default NotesPage;
