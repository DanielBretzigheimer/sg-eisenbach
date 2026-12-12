import { TeamDetails } from "../TeamDetails"

export function NineMMTwo() {
  return (
    <TeamDetails
      title="Gebrauchstpistole 2"
      members={[
        {
          name: "Paul Waigand",
          isLeader: true,
        },
        { name: "Emin Acig" },
        { name: "Eugen Gerlein" },
        { name: "Tuba Dilan Acig" },
      ]}
      resultLink="https://www.rwk-onlinemelder.de/online/listen/803?sel_group_id=74&sel_discipline_id=5&sel_class_id=21&showCombined=0"
    />
  )
}
