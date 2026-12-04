export interface CertificationDetails {
    date: string,
    name: string,
    organization: string
}

export interface CertificationList {
    certifications: CertificationDetails[]
}

const Certifications = (certifications: CertificationList) => {
    return (
        <section className="certifications">
            <div className="certification-header text-4xl pt-4 font-semibold">Certifications</div>
            <div className="certification-list">
                {
                    certifications.certifications.map(cert =>
                        <div key={cert.name} className="school pb-2 pt-2 font-light  text-lg/[1.4] lg:text-2xl/[1.2]">
                            <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-4">
                                <div className="col-span-1 lg:col-span-9"><span className="font-medium text-zinc-950 dark:text-zinc-400">{cert.name}</span></div>
                            </div>
                            <div className="grid grid-cols-1 mt-[-0.05rem] lg:mt-[-0.05rem] lg:grid-cols-12 lg:gap-4">
                                <div className="col-span-1 lg:col-span-9"><span className="text-lg/[1.2]">{cert.organization} ({cert.date})</span></div>
                            </div>
                        </div>
                    )
                }
            </div>
        </section>
    )
};

export default Certifications