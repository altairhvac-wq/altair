const json = rows
  .filter(r => r[0] !== "" && r[1] !== "") // only real jobs
  .map(r => ({
    date: r[0],
    customer: r[1],
    email: r[2],
    type: r[3],
    status: r[4],
    tech: r[5],
    time: r[6],
    jobId: r[7],
    revenue: r[8]
  }));