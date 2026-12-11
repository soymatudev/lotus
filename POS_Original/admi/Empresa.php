<?php

namespace Admi;

/**
 * Empresa
 *
 * @Table(name="empresa")
 * @Entity
 */
class Empresa
{
    public function getASClassName()
    {
        return 'Admi.Empresa';
    }

    /**
     * @var smallint $a1CveEmp
     *
     * @Column(name="a1_cve_emp", type="smallint", nullable=false)
     * @Id
     */
    public $a1CveEmp;

    /**
     * @var string $a1NomBre
     *
     * @Column(name="a1_nom_bre", type="string", length=60, nullable=true)
     */
    public $a1NomBre;

    /**
     * @var smallint $a1NumBit
     *
     * @Column(name="a1_num_bit", type="smallint", nullable=true)
     */
    public $a1NumBit;


    /**
     * Set a1CveEmp
     *
     * @param smallint $a1CveEmp
     */
    public function setA1CveEmp($a1CveEmp)
    {
        $this->a1CveEmp = $a1CveEmp;
    }

    /**
     * Get a1CveEmp
     *
     * @return smallint $a1CveEmp
     */
    public function getA1CveEmp()
    {
        return $this->a1CveEmp;
    }

    /**
     * Set a1NomBre
     *
     * @param string $a1NomBre
     */
    public function setA1NomBre($a1NomBre)
    {
        $this->a1NomBre = $a1NomBre;
    }

    /**
     * Get a1NomBre
     *
     * @return string $a1NomBre
     */
    public function getA1NomBre()
    {
        return $this->a1NomBre;
    }

    /**
     * Set a1NumBit
     *
     * @param smallint $a1NumBit
     */
    public function setA1NumBit($a1NumBit)
    {
        $this->a1NumBit = $a1NumBit;
    }

    /**
     * Get a1NumBit
     *
     * @return smallint $a1NumBit
     */
    public function getA1NumBit()
    {
        return $this->a1NumBit;
    }
}