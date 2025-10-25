package myagenda.agenda_back.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "tb_commitment")
@Setter
@Getter
public class Commitment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "commitment_id")
    public UUID commitmentId;

    @Column(name = "title", nullable = false)
    public String title;

    @Column(name = "description", nullable = true, columnDefinition = "TEXT")
    public String description;

    @Column(name = "commitment_date", nullable = false)
    public LocalDate commitmentDate;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    public User user;
}
