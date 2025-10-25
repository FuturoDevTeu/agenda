package myagenda.agenda_back.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface Commitment extends JpaRepository<Commitment, UUID>{
}
